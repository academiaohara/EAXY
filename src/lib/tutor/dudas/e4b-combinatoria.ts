import type { ExerciseDoubts } from "../doubts";

/**
 * 4.º ESO (Matemáticas B): dudas de alumno de cada ejercicio del cuaderno `e4b-combinatoria`
 * (`src/components/lesson/notebook/ejercicios/eso4b/CombinatoriaEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E4B_COMBINATORIA: ExerciseDoubts[] = [
  {
    id: "e4b-combinatoria-menu",
    setId: "e4b-combinatoria",
    index: 0,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "comb4b-menu-distinto",
            question: "¿Cuándo son distintos dos menús?",
            steps: [{ say: "Consideramos distintos dos menús si cambia al menos un plato: el primero, el segundo o el postre." }],
            result: { say: "Basta con que cambie un plato." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "comb4b-menu-arbol",
            question: "¿Cómo se dibuja el árbol?",
            steps: [
              { say: "Sacamos 3 ramas, una por primero." },
              { say: "De cada una salimos con 2 ramas de segundo, y de cada una de esas, 2 de postre." },
              { say: "Contamos las puntas finales: cada una es un menú." },
            ],
            result: { say: "Cada camino de la raíz a una punta es un menú distinto." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "comb4b-menu-multiplicar",
            question: "¿Por qué se multiplica y no se suma?",
            steps: [
              { say: "Vemos que cada primero se combina con los 2 segundos: 3 · 2 = 6 parejas." },
              { say: "Combinamos cada pareja con los 2 postres.", tex: String.raw`6 \cdot 2 = 12` },
            ],
            result: { say: "Elegimos primero y segundo y postre: las opciones se multiplican." },
          },
          {
            id: "comb4b-menu-sumar",
            question: "¿Cuándo se suma?",
            steps: [{ say: "Sumamos cuando elegimos una cosa u otra: si solo pidiéramos un plato, habría 3 + 2 + 2 = 7 opciones." }],
            result: { say: "«Y» multiplica; «o» suma." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "comb4b-menu-otro",
            question: "¿Y si añaden un postre más?",
            steps: [{ say: "Cambiamos el último factor.", tex: String.raw`3 \cdot 2 \cdot 3 = 18` }],
            result: { say: "Saldrían 18 menús." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-combinatoria-codigos",
    setId: "e4b-combinatoria",
    index: 1,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "comb4b-cod-cero",
            question: "¿Vale un código que empiece por 0?",
            steps: [{ say: "Pensamos en un candado: 0371 es un código válido, el 0 no se quita." }],
            result: { say: "Sí: un código no es un número, el 0 delante cuenta." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "comb4b-cod-orden",
            question: "¿Cómo sé que importa el orden?",
            steps: [{ say: "Comparamos 1234 con 4321: tienen las mismas cifras, pero no abren el mismo candado." }],
            result: { say: "Si cambiar el orden da otro resultado, el orden importa." },
          },
          {
            id: "comb4b-cod-repeticion",
            question: "¿Cómo sé que se pueden repetir?",
            steps: [{ say: "Vemos que nada lo impide: 7777 es un código válido." }],
            result: { say: "Cada posición puede usar cualquier cifra, aunque ya haya salido." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "comb4b-cod-potencia",
            question: "¿Por qué es 10 elevado a 4?",
            steps: [{ say: "Multiplicamos 10 opciones por cada una de las 4 posiciones: es multiplicar 10 por sí mismo 4 veces." }],
            result: { say: "Opciones elevadas al número de posiciones.", tex: String.raw`10^4 = 10\,000` },
          },
          {
            id: "comb4b-cod-intuicion",
            question: "¿Hay otra forma de verlo?",
            steps: [{ say: "Contamos los códigos del 0000 al 9999: son todos los números del 0 al 9 999." }],
            result: { say: "10 000 códigos, del 0000 al 9999." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "comb4b-cod-sin-repetir",
            question: "¿Y si las cifras no pudieran repetirse?",
            steps: [{ say: "Quitamos una opción en cada posición.", tex: String.raw`10 \cdot 9 \cdot 8 \cdot 7 = 5\,040` }],
            result: { say: "Serían 5 040 códigos." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-combinatoria-podio",
    setId: "e4b-combinatoria",
    index: 4,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "comb4b-pod-que-cuenta",
            question: "¿Qué cuenta como podio distinto?",
            steps: [{ say: "Consideramos distinto si cambia quién está o en qué puesto: Ana oro y Luis plata no es lo mismo que al revés." }],
            result: { say: "Cuentan las personas y su puesto." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "comb4b-pod-ordinarias",
            question: "¿Por qué son variaciones y no permutaciones?",
            steps: [{ say: "Vemos que solo subimos 3 corredores de 8: no entran todos." }],
            result: { say: "Variaciones: se elige una parte y el orden importa. Permutaciones: entran todos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "comb4b-pod-7",
            question: "¿Por qué para la plata quedan 7?",
            steps: [{ say: "Quitamos al que ha ganado el oro: no puede estar también en plata." }],
            result: { say: "Cada puesto deja un corredor menos para el siguiente." },
          },
          {
            id: "comb4b-pod-notacion",
            question: "¿Qué significa V₈,₃?",
            steps: [{ say: "Leemos variaciones de 8 elementos tomados de 3 en 3: multiplicamos 3 factores empezando en 8 y bajando." }],
            result: { say: "Tantos factores como puestos, empezando por el total." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "comb4b-pod-cuenta",
            question: "¿Cómo se hace 8 · 7 · 6 de cabeza?",
            steps: [{ say: "Multiplicamos por partes.", tex: String.raw`8 \cdot 7 = 56 \qquad 56 \cdot 6 = 336` }],
            result: { say: "336." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "comb4b-pod-sin-orden",
            question: "¿Y si solo importara quién sube, no el puesto?",
            steps: [{ say: "Dividimos entre los 6 órdenes de 3 personas.", tex: String.raw`\frac{336}{6} = 56` }],
            result: { say: "Serían 56 grupos: combinaciones." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-combinatoria-estanteria",
    setId: "e4b-combinatoria",
    index: 5,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "comb4b-est-distintos",
            question: "¿Importa que los libros sean distintos?",
            steps: [{ say: "Pensamos en 5 libros iguales: los ordenemos como los ordenemos, la estantería se ve igual." }],
            result: { say: "Sí: solo con libros distintos cada orden es una colocación nueva." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "comb4b-est-permutacion",
            question: "¿Qué tiene de especial una permutación?",
            steps: [{ say: "Vemos que usamos todos los elementos: solo decidimos el orden." }],
            result: { say: "Una permutación es una variación en la que entran todos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "comb4b-est-factorial",
            question: "¿Qué es el factorial?",
            steps: [
              { say: "Multiplicamos el número por todos los enteros que hay por debajo, hasta 1." },
              { say: "Lo vemos con huecos: 5 libros para el primer hueco, 4 para el segundo, y así." },
            ],
            result: { say: "5! es 5 · 4 · 3 · 2 · 1." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "comb4b-est-120",
            question: "¿Cómo sale 120?",
            steps: [{ say: "Multiplicamos paso a paso.", tex: String.raw`5 \cdot 4 = 20 \quad 20 \cdot 3 = 60 \quad 60 \cdot 2 = 120` }],
            result: { say: "120." },
          },
          {
            id: "comb4b-est-crece",
            question: "¿Crece muy deprisa el factorial?",
            steps: [{ say: "Calculamos con 10 libros.", tex: String.raw`10! = 3\,628\,800` }],
            result: { say: "Sí: con solo 10 libros hay más de tres millones y medio de órdenes." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "comb4b-est-fijo",
            question: "¿Y si un libro tiene que ir siempre el primero?",
            steps: [{ say: "Fijamos ese libro y ordenamos los otros 4.", tex: String.raw`4! = 24` }],
            result: { say: "24 formas." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-combinatoria-sin-orden",
    setId: "e4b-combinatoria",
    index: 9,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "comb4b-so-grupo",
            question: "¿En un grupo importa el orden?",
            steps: [{ say: "Pensamos que el grupo Ana, Luis y Eva es el mismo que Eva, Ana y Luis." }],
            result: { say: "No: un grupo es el mismo sea cual sea el orden en que se nombre." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "comb4b-so-por-que-variaciones",
            question: "¿Por qué contamos con orden si no importa?",
            steps: [{ say: "Empezamos por lo fácil de contar, las filas ordenadas, y luego corregimos lo que sobra." }],
            result: { say: "Es un truco: contar de más y después quitar las repeticiones." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "comb4b-so-6-ordenes",
            question: "¿Por qué cada grupo aparece 6 veces?",
            steps: [{ say: "Escribimos los órdenes de A, B y C.", tex: String.raw`ABC,\ ACB,\ BAC,\ BCA,\ CAB,\ CBA` }],
            result: { say: "Tres personas se ordenan de 3! = 6 formas." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "comb4b-so-dividir",
            question: "¿Por qué dividimos entre 6?",
            steps: [{ say: "Vemos que las 210 filas cuentan cada grupo 6 veces; dividimos para contarlo una sola vez." }],
            result: { say: "210 entre 6 da 35 grupos.", tex: String.raw`C_{7,3} = 35` },
          },
          {
            id: "comb4b-so-formula",
            question: "¿Hay una fórmula directa?",
            steps: [{ say: "Escribimos las combinaciones como variaciones entre permutaciones.", tex: String.raw`C_{7,3} = \frac{V_{7,3}}{P_3} = \frac{7 \cdot 6 \cdot 5}{3 \cdot 2 \cdot 1}` }],
            result: { say: "Combinaciones = variaciones entre el factorial de los elegidos." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "comb4b-so-4",
            question: "¿Y grupos de 4 con los 7 alumnos?",
            steps: [{ say: "Calculamos igual.", tex: String.raw`\frac{7 \cdot 6 \cdot 5 \cdot 4}{4 \cdot 3 \cdot 2 \cdot 1} = \frac{840}{24} = 35` }],
            result: { say: "También 35: elegir 4 que van es elegir 3 que se quedan." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-combinatoria-importa-orden",
    setId: "e4b-combinatoria",
    index: 10,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "comb4b-io-diferencia",
            question: "¿Qué cambia entre las dos preguntas?",
            steps: [{ say: "Vemos que en la primera los dos puestos son iguales, y en la segunda cada uno tiene un cargo." }],
            result: { say: "Con cargos, el orden importa; sin cargos, no." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "comb4b-io-entre-2",
            question: "¿Por qué se divide entre 2?",
            steps: [{ say: "Vemos que 5 · 4 cuenta cada pareja dos veces: Ana-Luis y Luis-Ana." }],
            result: { say: "Dos personas se ordenan de 2 formas: dividimos entre 2." },
          },
          {
            id: "comb4b-io-lista",
            question: "¿Cómo lo compruebo con una lista?",
            steps: [{ say: "Llamamos a los candidatos A, B, C, D y E y escribimos las parejas.", tex: String.raw`AB\ AC\ AD\ AE\ BC\ BD\ BE\ CD\ CE\ DE` }],
            result: { say: "Salen 10 parejas." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "comb4b-io-doble",
            question: "¿Por qué con cargos sale justo el doble?",
            steps: [{ say: "Vemos que cada pareja puede repartirse los cargos de 2 formas: quién es presidente y quién secretario." }],
            result: { say: "10 parejas · 2 repartos = 20." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "comb4b-io-regla",
            question: "¿Cómo sé en un problema si uso variaciones o combinaciones?",
            steps: [{ say: "Nos preguntamos: si intercambio dos elegidos, ¿cambia el resultado? Si cambia, variaciones; si no, combinaciones." }],
            result: { say: "La pregunta clave es si importa el orden." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-combinatoria-impares",
    setId: "e4b-combinatoria",
    index: 2,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "cob4-impares-1a",
            question: "¿Se pueden repetir?",
            steps: [
              { say: "Leemos el enunciado: no dice que sean distintas, así que 1 133 vale." },
            ],
            result: { say: "Con repetición." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "cob4-impares-2a",
            question: "¿Por qué se multiplica?",
            steps: [
              { say: "Dibujamos el árbol: cada rama de la primera cifra se abre en 5 para la segunda, y así." },
            ],
            result: { say: "5⁴ = 625." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-combinatoria-quinielas",
    setId: "e4b-combinatoria",
    index: 3,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "cob4-quinielas-1a",
            question: "¿Importa el orden?",
            steps: [
              { say: "Comprobamos que sí: 1 en el primer partido y X en el segundo no es lo mismo que al revés." },
            ],
            result: { say: "Variaciones." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "cob4-quinielas-2a",
            question: "¿Por qué 3 elevado a 15?",
            steps: [
              { say: "Multiplicamos 3 opciones por cada uno de los 15 partidos." },
            ],
            result: { say: "Más de 14 millones." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-combinatoria-banderas",
    setId: "e4b-combinatoria",
    index: 6,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "cob4-banderas-1a",
            question: "¿Por qué 4 y luego 3?",
            steps: [
              { say: "Gastamos un color en cada franja: nos queda uno menos para la siguiente." },
            ],
            result: { say: "5 · 4 · 3." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "cob4-banderas-2a",
            question: "¿Por qué importa el orden?",
            steps: [
              { say: "Comparamos rojo-azul-verde con verde-azul-rojo: son banderas distintas." },
            ],
            result: { say: "Variaciones." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-combinatoria-anagramas",
    setId: "e4b-combinatoria",
    index: 7,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "cob4-anagramas-1a",
            question: "¿Qué es 5!?",
            steps: [
              { say: "Multiplicamos 5 · 4 · 3 · 2 · 1: cada posición tiene una letra menos para elegir." },
            ],
            result: { say: "120." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "cob4-anagramas-2a",
            question: "¿Por qué 2 · 4!?",
            steps: [
              { say: "Elegimos primero la vocal del principio, 2 opciones, y después ordenamos las 4 letras que quedan." },
            ],
            result: { say: "48." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-combinatoria-liga",
    setId: "e4b-combinatoria",
    index: 8,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "cob4-liga-1a",
            question: "¿Por qué entre 2?",
            steps: [
              { say: "Contamos 6 · 5 parejas ordenadas, pero A-B y B-A son el mismo partido: cada uno sale dos veces." },
            ],
            result: { say: "15." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "cob4-liga-2a",
            question: "¿Por qué ahora se multiplica?",
            steps: [
              { say: "Vemos que en ida y vuelta A-B y B-A sí son partidos distintos." },
            ],
            result: { say: "Son variaciones: 6 · 5 = 30." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-combinatoria-comision",
    setId: "e4b-combinatoria",
    index: 11,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "cob4-comision-1a",
            question: "¿Por qué entre 3 · 2 · 1?",
            steps: [
              { say: "Quitamos las repeticiones: cada grupo de 3 aparece 3! = 6 veces en distinto orden." },
            ],
            result: { say: "84 comisiones." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "cob4-comision-2a",
            question: "¿Por qué contamos las de solo chicos?",
            steps: [
              { say: "Pensamos en el contrario de «al menos una chica»: ninguna chica." },
            ],
            result: { say: "Son 10." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "cob4-comision-3a",
            question: "¿Se puede contar directamente?",
            steps: [
              { say: "Sumamos los casos con 1, 2 y 3 chicas: 4 · 10 + 6 · 5 + 4 = 40 + 30 + 4 = 74." },
            ],
            result: { say: "Sale igual, pero cuesta más." },
          },
        ],
      },
    ],
  },
];
