import type { ExerciseDoubts } from "../doubts";

/**
 * 4.º ESO: dudas de alumno de cada ejercicio del cuaderno `e4e-sistemas`
 * (`src/components/lesson/notebook/ejercicios/eso4/SistemasEjercicios.tsx`). Una entrada por ejercicio, con `index`
 * desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E4E_SISTEMAS: ExerciseDoubts[] = [
  /* 0 · Sustitución: x + 3y = 11, 2x − y = 1 → (2, 3). */
  {
    id: "e4e-sistemas-sustitucion",
    setId: "e4e-sistemas",
    index: 0,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "sis4-sus-que-es-solucion",
            question: "¿Qué es la solución de un sistema?",
            steps: [
              { say: "Buscamos una pareja de valores, x e y, que cumpla las dos ecuaciones a la vez." },
              { say: "Cada ecuación sola tiene infinitas parejas; nos quedamos con la que comparten." },
            ],
            result: { say: "Es el par (x, y) que hace ciertas las dos ecuaciones al mismo tiempo." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "sis4-sus-por-que-x",
            question: "¿Por qué despejamos la x de la primera?",
            steps: [
              { say: "Buscamos una incógnita con un 1 delante: así despejamos sin dividir." },
              { say: "En la primera, la x no lleva número: pasamos el 3y restando.", tex: String.raw`x = 11 - 3y` },
              { say: "También podemos despejar la y de la segunda, que lleva −1.", tex: String.raw`y = 2x - 1` },
            ],
            result: { say: "Elegimos la incógnita más cómoda: la que no tiene coeficiente." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis4-sus-parentesis",
            question: "¿Por qué hay que poner 11 − 3y entre paréntesis?",
            steps: [
              { say: "Cambiamos la x por todo lo que vale, y el 2 multiplica a todo.", tex: String.raw`2x = 2\,(11 - 3y) = 22 - 6y` },
              { say: "Sin paréntesis multiplicamos solo el 11 y la cuenta sale mal." },
            ],
            result: { say: "El paréntesis asegura que el 2 multiplica a los dos términos." },
          },
          {
            id: "sis4-sus-menos-7y",
            question: "¿De dónde sale −7y?",
            steps: [
              { say: "Quitamos el paréntesis y nos quedan dos términos en y.", tex: String.raw`22 - 6y - y = 1` },
              { say: "Juntamos: −6y − y = −7y.", tex: String.raw`22 - 7y = 1` },
              { say: "Despejamos.", tex: String.raw`-7y = -21 \to y = 3` },
            ],
            result: { say: "Sumamos las y: −6y y −y hacen −7y." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis4-sus-donde-sustituir",
            question: "¿Dónde sustituyo la y para sacar la x?",
            steps: [
              { say: "Usamos la x despejada del principio: es lo más rápido.", tex: String.raw`x = 11 - 3 \cdot 3 = 11 - 9 = 2` },
              { say: "Sustituir en cualquier ecuación del sistema nos daría lo mismo." },
            ],
            result: { say: "En la expresión ya despejada: x = 2." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "sis4-sus-comprobar",
            question: "¿Cómo compruebo la solución?",
            steps: [
              { say: "Sustituimos (2, 3) en la primera.", tex: String.raw`2 + 3 \cdot 3 = 11` },
              { say: "Sustituimos en la segunda.", tex: String.raw`2 \cdot 2 - 3 = 1` },
            ],
            result: { say: "Cumple las dos: en la gráfica, las rectas se cortan en (2, 3)." },
          },
        ],
      },
    ],
  },

  /* 1 · Igualación: x = 2y + 1, x = 7 − y → (5, 2). */
  {
    id: "e4e-sistemas-igualacion",
    setId: "e4e-sistemas",
    index: 1,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis4-igu-por-que-igualar",
            question: "¿Por qué podemos igualar 2y + 1 con 7 − y?",
            steps: [
              { say: "Vemos que las dos expresiones valen lo mismo: x." },
              { say: "Usamos que si dos cosas son iguales a una tercera, son iguales entre sí.", tex: String.raw`x = 2y + 1 \quad x = 7 - y \ \to \ 2y + 1 = 7 - y` },
            ],
            result: { say: "Las dos son x, así que son iguales: nos queda una ecuación con solo y." },
          },
          {
            id: "sis4-igu-cuando",
            question: "¿Cuándo conviene igualación?",
            steps: [
              { say: "La usamos cuando la misma incógnita ya está despejada en las dos ecuaciones, como aquí." },
            ],
            result: { say: "Si las dos ecuaciones empiezan con «x =», igualación es lo más directo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis4-igu-3y",
            question: "¿Cómo sale 3y = 6?",
            steps: [
              { say: "Pasamos la −y a la izquierda sumando.", tex: String.raw`2y + y + 1 = 7` },
              { say: "Pasamos el 1 a la derecha restando.", tex: String.raw`3y = 7 - 1 = 6` },
              { say: "Dividimos entre 3.", tex: String.raw`y = 2` },
            ],
            result: { say: "Juntamos las y a un lado y los números al otro." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis4-igu-cual-usar",
            question: "¿Daría lo mismo usar x = 7 − y?",
            steps: [
              { say: "Sustituimos y = 2 en la otra.", tex: String.raw`x = 7 - 2 = 5` },
              { say: "Nos sale el mismo valor, porque las dos ecuaciones se cumplen a la vez." },
            ],
            result: { say: "Sí: cualquiera de las dos da x = 5; usar la otra sirve de comprobación." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "sis4-igu-orden",
            question: "¿Se escribe (5, 2) o (2, 5)?",
            steps: [{ say: "Ponemos primero la x y después la y, siempre en ese orden." }],
            result: { say: "La solución es (5, 2): x = 5, y = 2." },
          },
        ],
      },
    ],
  },

  /* 2 · Reducción: 3x + 2y = 7, 5x − 3y = 37 → (5, −4). */
  {
    id: "e4e-sistemas-reduccion",
    setId: "e4e-sistemas",
    index: 3,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis4-red-por-que-3-y-2",
            question: "¿Por qué multiplicamos por 3 y por 2?",
            steps: [
              { say: "Miramos los coeficientes de y: 2 y −3." },
              { say: "Buscamos que los dos se conviertan en 6, uno positivo y otro negativo.", tex: String.raw`2 \cdot 3 = 6 \qquad -3 \cdot 2 = -6` },
              { say: "Así, al sumarlas, nos desaparecen las y." },
            ],
            result: { say: "Cruzamos los coeficientes para llegar al m.c.m., 6, con signos opuestos." },
          },
          {
            id: "sis4-red-toda-ecuacion",
            question: "¿Hay que multiplicar también el número de la derecha?",
            steps: [
              { say: "Multiplicamos la ecuación entera, los dos lados.", tex: String.raw`3 \cdot 7 = 21 \qquad 2 \cdot 37 = 74` },
              { say: "Si no lo hacemos, la igualdad deja de ser cierta." },
            ],
            result: { say: "Sí: todos los términos, también el de la derecha." },
          },
          {
            id: "sis4-red-eliminar-x",
            question: "¿Podríamos eliminar la x en vez de la y?",
            steps: [
              { say: "Multiplicamos la primera por 5 y la segunda por −3.", tex: String.raw`15x + 10y = 35 \qquad -15x + 9y = -111` },
              { say: "Sumamos y despejamos.", tex: String.raw`19y = -76 \to y = -4` },
            ],
            result: { say: "Sí: se puede eliminar cualquiera de las dos; sale lo mismo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis4-red-sumar",
            question: "¿Por qué se suman las ecuaciones?",
            steps: [
              { say: "Sumamos lados izquierdos y lados derechos: si a = b y c = d, entonces a + c = b + d." },
              { say: "Lo hacemos término a término.", tex: String.raw`(9x + 10x) + (6y - 6y) = 21 + 74` },
              { say: "Nos queda solo la x.", tex: String.raw`19x = 95 \to x = 5` },
            ],
            result: { say: "Sumamos para que las y opuestas se cancelen." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis4-red-15",
            question: "¿De dónde sale el 15?",
            steps: [
              { say: "Sustituimos x = 5 en la primera ecuación original.", tex: String.raw`3 \cdot 5 + 2y = 7` },
              { say: "Despejamos y.", tex: String.raw`2y = 7 - 15 = -8 \to y = -4` },
            ],
            result: { say: "El 15 es 3 · 5." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "sis4-red-comprobar",
            question: "¿Cómo compruebo la solución?",
            steps: [
              { say: "Sustituimos (5, −4) en la segunda ecuación, la que no hemos usado.", tex: String.raw`5 \cdot 5 - 3 \cdot (-4) = 25 + 12 = 37` },
            ],
            result: { say: "Da 37: la solución es correcta." },
          },
        ],
      },
    ],
  },

  /* 3 · No lineal: x + y = 7, xy = 12 → (3, 4) y (4, 3). */
  {
    id: "e4e-sistemas-no-lineal",
    setId: "e4e-sistemas",
    index: 4,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "sis4-nl-que-es",
            question: "¿Qué lo hace «no lineal»?",
            steps: [
              { say: "Miramos la segunda ecuación: multiplica x por y.", tex: String.raw`x \cdot y = 12` },
              { say: "Recordamos que en un sistema lineal las incógnitas solo aparecen sumadas y multiplicadas por números." },
            ],
            result: { say: "Es no lineal porque aparece el producto x · y." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "sis4-nl-despejar-lineal",
            question: "¿Por qué despejamos de la primera?",
            steps: [
              { say: "Despejamos de la ecuación lineal porque es la más sencilla.", tex: String.raw`y = 7 - x` },
              { say: "De la otra nos saldría una fracción.", tex: String.raw`y = \frac{12}{x}` },
            ],
            result: { say: "Despejamos donde no salen fracciones ni raíces." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis4-nl-paso-a-paso",
            question: "¿Cómo sale x² − 7x + 12 = 0?",
            steps: [
              { say: "Quitamos el paréntesis.", tex: String.raw`7x - x^2 = 12` },
              { say: "Lo pasamos todo a la derecha para que el x² quede positivo.", tex: String.raw`0 = x^2 - 7x + 12` },
            ],
            result: { say: "Ordenamos la ecuación de segundo grado con el x² positivo." },
          },
          {
            id: "sis4-nl-resolver",
            question: "¿Cómo se resuelve esa ecuación?",
            steps: [
              { say: "Aplicamos la fórmula con a = 1, b = −7 y c = 12.", tex: String.raw`x = \frac{7 \pm \sqrt{49 - 48}}{2} = \frac{7 \pm 1}{2}` },
              { say: "Separamos las dos soluciones.", tex: String.raw`x = 4 \qquad x = 3` },
            ],
            result: { say: "Salen x = 4 y x = 3." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis4-nl-cada-x-su-y",
            question: "¿Por qué cada x lleva su propia y?",
            steps: [
              { say: "Sustituimos cada x en y = 7 − x.", tex: String.raw`x = 3 \to y = 4 \qquad x = 4 \to y = 3` },
              { say: "Formamos parejas: no podemos mezclar la x de una con la y de otra." },
            ],
            result: { say: "Cada solución es una pareja (x, y)." },
          },
          {
            id: "sis4-nl-dos-cortes",
            question: "¿Por qué hay dos soluciones?",
            steps: [
              { say: "Dibujamos x + y = 7, que es una recta, y xy = 12, que es una curva (una hipérbola)." },
              { say: "Vemos que la recta atraviesa la curva en dos puntos." },
            ],
            result: { say: "Cada punto de corte es una solución: aquí hay dos." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "sis4-nl-comprobar",
            question: "¿Cómo compruebo (3, 4)?",
            steps: [
              { say: "Sumamos y multiplicamos.", tex: String.raw`3 + 4 = 7 \qquad 3 \cdot 4 = 12` },
            ],
            result: { say: "Cumple las dos; y (4, 3), también." },
          },
        ],
      },
    ],
  },

  /* 4 · Perímetro 34 y diagonal 13 → lados 12 y 5. */
  {
    id: "e4e-sistemas-rectangulo",
    setId: "e4e-sistemas",
    index: 9,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis4-rect-17",
            question: "¿Por qué x + y = 17 y no 34?",
            steps: [
              { say: "Escribimos el perímetro: sumamos los cuatro lados.", tex: String.raw`2x + 2y = 34` },
              { say: "Dividimos entre 2.", tex: String.raw`x + y = 17` },
            ],
            result: { say: "El perímetro cuenta cada lado dos veces: la mitad es x + y." },
          },
          {
            id: "sis4-rect-pitagoras",
            question: "¿Por qué sale Pitágoras?",
            steps: [
              { say: "Trazamos la diagonal: parte el rectángulo en dos triángulos rectángulos." },
              { say: "Tomamos los lados, x e y, como catetos, y la diagonal como hipotenusa.", tex: String.raw`x^2 + y^2 = 13^2 = 169` },
            ],
            result: { say: "La diagonal es la hipotenusa del triángulo que forman dos lados." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis4-rect-17-menos-x",
            question: "¿De dónde sale 17 − x?",
            steps: [{ say: "Despejamos y de la primera ecuación.", tex: String.raw`x + y = 17 \to y = 17 - x` }],
            result: { say: "Despejamos y de la ecuación sencilla y la llevamos a la otra." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis4-rect-cuadrado",
            question: "¿Cómo se desarrolla (17 − x)²?",
            steps: [
              { say: "Usamos el cuadrado de una resta.", tex: String.raw`(a - b)^2 = a^2 - 2ab + b^2` },
              { say: "Sustituimos a = 17 y b = x.", tex: String.raw`(17 - x)^2 = 289 - 34x + x^2` },
            ],
            result: { say: "Sale 289 − 34x + x²; no basta con elevar cada término." },
          },
          {
            id: "sis4-rect-120",
            question: "¿De dónde sale el 120?",
            steps: [
              { say: "Juntamos las x² y pasamos el 169 a la izquierda.", tex: String.raw`2x^2 - 34x + 289 - 169 = 0` },
              { say: "Restamos.", tex: String.raw`289 - 169 = 120` },
              { say: "Dividimos todo entre 2 para tener números más pequeños.", tex: String.raw`x^2 - 17x + 60 = 0` },
            ],
            result: { say: "Es 289 − 169." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sis4-rect-raiz",
            question: "¿De dónde sale el 7?",
            steps: [
              { say: "Calculamos el discriminante.", tex: String.raw`17^2 - 4 \cdot 60 = 289 - 240 = 49` },
              { say: "Sacamos la raíz.", tex: String.raw`\sqrt{49} = 7` },
            ],
            result: { say: "Es la raíz del discriminante." },
          },
          {
            id: "sis4-rect-una-solucion",
            question: "¿Por qué son dos soluciones pero un solo rectángulo?",
            steps: [
              { say: "Calculamos el otro lado en cada caso.", tex: String.raw`x = 12 \to y = 5 \qquad x = 5 \to y = 12` },
              { say: "Vemos que es el mismo rectángulo, solo que girado." },
            ],
            result: { say: "Las dos soluciones dan el mismo rectángulo de 12 por 5." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "sis4-rect-comprobar",
            question: "¿Cómo compruebo el resultado?",
            steps: [
              { say: "Calculamos el perímetro.", tex: String.raw`2 \cdot 12 + 2 \cdot 5 = 34` },
              { say: "Calculamos la diagonal.", tex: String.raw`\sqrt{144 + 25} = \sqrt{169} = 13` },
            ],
            result: { say: "Perímetro 34 y diagonal 13: es correcto." },
          },
        ],
      },
    ],
  },

  /* 5 · Edades: p − 5 = 4(h − 5), p + 5 = 2(h + 5) → p = 25, h = 10. */
  {
    id: "e4e-sistemas-edades",
    setId: "e4e-sistemas",
    index: 10,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis4-ed-menos-5",
            question: "¿Por qué restamos 5 a los dos?",
            steps: [
              { say: "Pensamos que hace 5 años los dos eran 5 años más jóvenes." },
              { say: "Escribimos sus edades de entonces.", tex: String.raw`p - 5 \qquad h - 5` },
            ],
            result: { say: "El tiempo pasa igual para los dos: a los dos les quitamos 5." },
          },
          {
            id: "sis4-ed-cuatro-veces",
            question: "¿Dónde va el 4?",
            steps: [
              { say: "Leemos: la edad del padre era cuatro veces la del hijo." },
              { say: "Multiplicamos por 4 la edad del hijo, la pequeña, para igualarla con la del padre.", tex: String.raw`p - 5 = 4\,(h - 5)` },
            ],
            result: { say: "El 4 multiplica a la edad menor, la del hijo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis4-ed-doble",
            question: "¿Por qué el paréntesis en 2(h + 5)?",
            steps: [
              { say: "Multiplicamos por 2 toda la edad futura del hijo, h + 5, no solo la h." },
              { say: "Sin paréntesis decimos otra cosa.", tex: String.raw`2h + 5 \neq 2\,(h + 5) = 2h + 10` },
            ],
            result: { say: "El doble afecta a la edad completa del hijo dentro de 5 años." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis4-ed-despejar-p",
            question: "¿Cómo sale p = 4h − 15?",
            steps: [
              { say: "Quitamos el paréntesis.", tex: String.raw`p - 5 = 4h - 20` },
              { say: "Sumamos 5 a los dos lados.", tex: String.raw`p = 4h - 15` },
            ],
            result: { say: "Despejamos p de la primera ecuación." },
          },
          {
            id: "sis4-ed-h-10",
            question: "¿Cómo se llega a h = 10?",
            steps: [
              { say: "Sustituimos p en la segunda.", tex: String.raw`4h - 15 + 5 = 2h + 10` },
              { say: "Juntamos las h a la izquierda y los números a la derecha.", tex: String.raw`4h - 2h = 10 + 10` },
              { say: "Despejamos.", tex: String.raw`2h = 20 \to h = 10` },
            ],
            result: { say: "El hijo tiene 10 años.", tex: String.raw`h = 10` },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sis4-ed-comprobacion",
            question: "¿Qué comprueban los números 20 y 5, 30 y 15?",
            steps: [
              { say: "Calculamos las edades de hace 5 años: 20 y 5; vemos que 20 es cuatro veces 5.", tex: String.raw`20 = 4 \cdot 5` },
              { say: "Calculamos las de dentro de 5 años: 30 y 15; 30 es el doble de 15.", tex: String.raw`30 = 2 \cdot 15` },
            ],
            result: { say: "Se cumplen las dos condiciones del enunciado: la solución es correcta." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "sis4-ed-una-incognita",
            question: "¿Se podía hacer con una sola incógnita?",
            steps: [
              { say: "Llamamos h al hijo; hace 5 años el padre tenía 4(h − 5), así que hoy tiene 4(h − 5) + 5." },
              { say: "Planteamos la segunda condición con eso.", tex: String.raw`4\,(h - 5) + 10 = 2\,(h + 5)` },
              { say: "Resolvemos.", tex: String.raw`4h - 10 = 2h + 10 \to h = 10` },
            ],
            result: { say: "Sí, pero con dos incógnitas cada frase del enunciado se traduce de forma más directa." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-sistemas-suma-doble",
    setId: "e4e-sistemas",
    index: 2,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis4-suma-doble-1a",
            question: "¿Cómo se traduce la segunda?",
            steps: [
              { say: "Escribimos «al mayor le sumamos 1» como x + 1 y «el doble del menor» como 2y." },
            ],
            result: { say: "x + 1 = 2y." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis4-suma-doble-2a",
            question: "¿Por qué despejamos x?",
            steps: [
              { say: "Elegimos la incógnita que se despeja sin fracciones." },
            ],
            result: { say: "x = 2y − 1." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis4-suma-doble-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Sumamos 13 + 7 = 20 y calculamos 13 + 1 = 14 = 2 · 7." },
            ],
            result: { say: "Cumple las dos." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-sistemas-rebajas",
    setId: "e4e-sistemas",
    index: 5,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis4-rebajas-1a",
            question: "¿Por qué 0,80?",
            steps: [
              { say: "Quitamos el 20 % de rebaja: pagamos el 80 % del precio." },
            ],
            result: { say: "0,80x es la camisa rebajada." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis4-rebajas-2a",
            question: "¿Por qué 90 − x?",
            steps: [
              { say: "Despejamos y en la primera ecuación." },
            ],
            result: { say: "Lo llevamos a la segunda." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis4-rebajas-3a",
            question: "¿Cómo sale 81?",
            steps: [
              { say: "Multiplicamos 0,90 · 90 = 81 y juntamos 0,80x − 0,90x = −0,10x." },
            ],
            result: { say: "0,10x = 5, x = 50." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-sistemas-perdidas",
    setId: "e4e-sistemas",
    index: 6,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis4-perdidas-1a",
            question: "¿Por qué 0,90?",
            steps: [
              { say: "Restamos el 10 % que pierde: recuperamos el 90 % de lo que costó." },
            ],
            result: { say: "0,90x." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis4-perdidas-2a",
            question: "¿Por qué sustituimos?",
            steps: [
              { say: "Despejamos y en la ecuación sencilla y la llevamos a la otra: nos queda solo x." },
            ],
            result: { say: "Una ecuación de primer grado." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis4-perdidas-3a",
            question: "¿De dónde sale 0,05x?",
            steps: [
              { say: "Juntamos 0,90x − 0,85x = 0,05x y calculamos 0,85 · 2 000 = 1 700." },
            ],
            result: { say: "0,05x = 60, x = 1 200." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-sistemas-cafe",
    setId: "e4e-sistemas",
    index: 7,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis4-cafe-1a",
            question: "¿Por qué 6 · 30?",
            steps: [
              { say: "Calculamos lo que cuesta toda la mezcla: 30 kg a 6 €." },
            ],
            result: { say: "180 €." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis4-cafe-2a",
            question: "¿Cómo sale −3x?",
            steps: [
              { say: "Juntamos 5x − 8x = −3x." },
            ],
            result: { say: "−3x = −60." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis4-cafe-3a",
            question: "¿Tiene sentido que haya más del barato?",
            steps: [
              { say: "Comparamos: 6 está más cerca de 5 que de 8, así que ponemos más del barato." },
            ],
            result: { say: "Sí: 20 kg frente a 10." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-sistemas-padre-hijo",
    setId: "e4e-sistemas",
    index: 8,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis4-padre-hijo-1a",
            question: "¿Por qué y + 12 entre paréntesis?",
            steps: [
              { say: "Multiplicamos por 3 la edad futura del hijo entera." },
            ],
            result: { say: "3(y + 12)." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis4-padre-hijo-2a",
            question: "¿Por qué 36?",
            steps: [
              { say: "Calculamos 3 · 12 = 36 al quitar el paréntesis." },
            ],
            result: { say: "6y + 12 = 3y + 36." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis4-padre-hijo-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos las edades dentro de 12 años: 60 y 20." },
              { say: "Comprobamos que 60 es el triple de 20." },
            ],
            result: { say: "Cuadra." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-sistemas-encuentro",
    setId: "e4e-sistemas",
    index: 11,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis4-encuentro-1a",
            question: "¿Por qué 360 − x?",
            steps: [
              { say: "Medimos lo que recorre el segundo: lo que falta desde el encuentro hasta B." },
            ],
            result: { say: "Entre los dos recorren 360 km." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis4-encuentro-2a",
            question: "¿Por qué sumamos?",
            steps: [
              { say: "Sumamos las ecuaciones: x y −x se anulan." },
              { say: "Vemos que se acercan a 180 km por hora." },
            ],
            result: { say: "t = 2 h." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis4-encuentro-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos lo del segundo: 80 · 2 = 160 km; 200 + 160 = 360." },
            ],
            result: { say: "Cuadra." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-sistemas-area-perimetro",
    setId: "e4e-sistemas",
    index: 12,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis4-area-perimetro-1a",
            question: "¿Por qué es no lineal?",
            steps: [
              { say: "Vemos que en el área las incógnitas se multiplican: x · y." },
            ],
            result: { say: "Sale una ecuación de segundo grado." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis4-area-perimetro-2a",
            question: "¿Cómo queda la ecuación?",
            steps: [
              { say: "Quitamos el paréntesis: 17x − x² = 60, y pasamos todo a la derecha." },
            ],
            result: { say: "x² − 17x + 60 = 0." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis4-area-perimetro-3a",
            question: "¿Por qué 7?",
            steps: [
              { say: "Calculamos el discriminante: 289 − 240 = 49, cuya raíz es 7." },
            ],
            result: { say: "x = 12 o x = 5: el mismo rectángulo." },
          },
        ],
      },
    ],
  },
];
