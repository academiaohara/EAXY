import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º Bachillerato CCSS: dudas de alumno de cada ejercicio del cuaderno `e1c-combinatoria`
 * (`src/components/lesson/notebook/ejercicios/ccss1/CombinatoriaEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1C_COMBINATORIA: ExerciseDoubts[] = [
  {
    id: "e1c-combinatoria-permutaciones",
    setId: "e1c-combinatoria",
    index: 0,
    course: "1.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "comb1c-perm-sin-sentido",
            question: "¿Por qué cuentan las palabras sin sentido?",
            steps: [{ say: "Contamos órdenes de letras, no palabras del diccionario: RBOIL vale igual que LIBRO." }],
            result: { say: "Se cuentan todas las ordenaciones de las letras." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "comb1c-perm-distintas",
            question: "¿Por qué importa que las letras sean distintas?",
            steps: [
              { say: "Pensamos en CASA: si cambiamos las dos A de sitio, la palabra no cambia." },
              { say: "Dividimos en ese caso entre los órdenes de las letras repetidas.", tex: String.raw`\frac{4!}{2!} = 12` },
            ],
            result: { say: "Con letras repetidas hay menos palabras; con LIBRO no hay ninguna repetida." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "comb1c-perm-por-que-baja",
            question: "¿Por qué las opciones van bajando de una en una?",
            steps: [{ say: "Colocamos una letra en el primer hueco y ya no podemos usarla: para el segundo hueco quedan 4." }],
            result: { say: "Cada letra usada deja una menos para los huecos siguientes." },
          },
          {
            id: "comb1c-perm-calc",
            question: "¿Cómo calculo 5! rápido?",
            steps: [{ say: "Multiplicamos de dos en dos.", tex: String.raw`5 \cdot 4 = 20 \quad 20 \cdot 3 = 60 \quad 60 \cdot 2 = 120` }],
            result: { say: "120." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "comb1c-perm-l-delante",
            question: "¿Y cuántas empiezan por L?",
            steps: [{ say: "Fijamos la L delante y ordenamos las otras 4.", tex: String.raw`4! = 24` }],
            result: { say: "24: la quinta parte de 120." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-combinatoria-quinielas",
    setId: "e1c-combinatoria",
    index: 1,
    course: "1.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "comb1c-quin-que-es",
            question: "¿Cómo se rellena una quiniela?",
            steps: [{ say: "Ponemos en cada partido un 1 si gana el local, una X si empatan y un 2 si gana el visitante." }],
            result: { say: "Cada partido tiene 3 signos posibles." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "comb1c-quin-orden",
            question: "¿Por qué importa el orden?",
            steps: [{ say: "Comparamos «1 en el primer partido y X en el segundo» con lo contrario: son apuestas distintas." }],
            result: { say: "Cada signo va unido a su partido, así que la posición cuenta." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "comb1c-quin-potencia",
            question: "¿Por qué es 3 elevado a 14 y no 14 elevado a 3?",
            steps: [
              { say: "Contamos las opciones de cada partido, 3, y multiplicamos una vez por partido: 14 veces." },
              { say: "Comprobamos con 2 partidos: 1-1, 1-X, 1-2, X-1… salen 9, que es 3 al cuadrado.", tex: String.raw`3^2 = 9` },
            ],
            result: { say: "La base son las opciones y el exponente, las posiciones." },
          },
          {
            id: "comb1c-quin-calc",
            question: "¿Cómo se calcula 3 elevado a 14 sin calculadora?",
            steps: [
              { say: "Calculamos 3 elevado a 7 y lo elevamos al cuadrado.", tex: String.raw`3^7 = 2\,187` },
              { say: "Multiplicamos.", tex: String.raw`2\,187^2 = 4\,782\,969` },
            ],
            result: { say: "Partimos la potencia en dos mitades." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "comb1c-quin-pleno",
            question: "¿Qué probabilidad hay de acertar los 14 a ciegas?",
            steps: [{ say: "Tomamos una sola quiniela favorable entre todas.", tex: String.raw`\frac{1}{4\,782\,969}` }],
            result: { say: "Una entre casi cinco millones, si los resultados fueran igual de probables." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-combinatoria-variaciones",
    setId: "e1c-combinatoria",
    index: 3,
    course: "1.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "comb1c-var-diferente",
            question: "¿Qué lo diferencia de elegir 3 personas sin más?",
            steps: [{ say: "Vemos que cada elegido tiene un cargo distinto: no da igual quién es presidente." }],
            result: { say: "Con cargos importa el orden; sin cargos, no." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "comb1c-var-no-repite",
            question: "¿Por qué no se puede repetir?",
            steps: [{ say: "Pensamos que una persona no puede ser a la vez presidente y secretario." }],
            result: { say: "Cada persona ocupa como mucho un cargo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "comb1c-var-factores",
            question: "¿Cuántos factores hay que poner?",
            steps: [{ say: "Ponemos un factor por cada cargo, 3, empezando en 10 y bajando de uno en uno." }],
            result: { say: "Tantos factores como cargos.", tex: String.raw`10 \cdot 9 \cdot 8 = 720` },
          },
          {
            id: "comb1c-var-factorial",
            question: "¿Hay fórmula con factoriales?",
            steps: [{ say: "Dividimos 10! entre 7! y se van todos los factores del 7 hacia abajo.", tex: String.raw`V_{10,3} = \frac{10!}{7!} = 10 \cdot 9 \cdot 8` }],
            result: { say: "Es lo mismo, escrito con factoriales." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "comb1c-var-sin-cargos",
            question: "¿Y si fuera una comisión de 3 sin cargos?",
            steps: [{ say: "Dividimos entre los 6 órdenes de 3 personas.", tex: String.raw`\frac{720}{6} = 120` }],
            result: { say: "Serían 120 comisiones." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-combinatoria-primitiva",
    setId: "e1c-combinatoria",
    index: 4,
    course: "1.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "comb1c-prim-que-es",
            question: "¿Cómo funciona la primitiva?",
            steps: [{ say: "Elegimos 6 números distintos del 1 al 49; ganamos si coinciden con los 6 que salen." }],
            result: { say: "Una apuesta es un grupo de 6 números." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "comb1c-prim-orden",
            question: "¿Por qué no importa el orden?",
            steps: [{ say: "Vemos que da igual que el 7 salga el primero o el último: lo que cuenta es tenerlo marcado." }],
            result: { say: "Solo importa qué números salen, no en qué orden." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "comb1c-prim-entre-6",
            question: "¿Por qué se divide entre 6!?",
            steps: [
              { say: "Contamos primero con orden: 49 · 48 · … · 44." },
              { say: "Vemos que cada grupo de 6 números aparece en 6! = 720 órdenes distintos, y dividimos." },
            ],
            result: { say: "Dividimos para contar cada grupo una sola vez." },
          },
          {
            id: "comb1c-prim-binom",
            question: "¿Cómo se lee el número con paréntesis?",
            steps: [{ say: "Leemos «49 sobre 6»: combinaciones de 49 elementos tomados de 6 en 6.", tex: String.raw`\binom{49}{6} = C_{49,6}` }],
            result: { say: "Es el número combinatorio." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "comb1c-prim-cuenta",
            question: "¿Cómo sale 13 983 816?",
            steps: [
              { say: "Multiplicamos los seis factores de arriba.", tex: String.raw`49 \cdot 48 \cdot 47 \cdot 46 \cdot 45 \cdot 44 = 10\,068\,347\,520` },
              { say: "Dividimos entre 720.", tex: String.raw`10\,068\,347\,520 : 720 = 13\,983\,816` },
            ],
            result: { say: "Con calculadora, o simplificando antes de multiplicar." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "comb1c-prim-grande",
            question: "¿Por qué sale un número tan grande?",
            steps: [{ say: "Vemos que hay 49 números y elegimos 6: las combinaciones crecen muy rápido." }],
            result: { say: "Casi 14 millones de apuestas distintas." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-combinatoria-binomio",
    setId: "e1c-combinatoria",
    index: 7,
    course: "1.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "comb1c-bin-que-es",
            question: "¿Qué significa desarrollar?",
            steps: [{ say: "Quitamos la potencia y escribimos el resultado como suma de términos." }],
            result: { say: "Desarrollar es multiplicar hasta quitar los paréntesis." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "comb1c-bin-fila",
            question: "¿Cómo se saca la fila 5?",
            steps: [
              { say: "Partimos de la fila 4.", tex: String.raw`1 \quad 4 \quad 6 \quad 4 \quad 1` },
              { say: "Sumamos cada dos vecinos y ponemos 1 en los extremos.", tex: String.raw`1 \quad 5 \quad 10 \quad 10 \quad 5 \quad 1` },
            ],
            result: { say: "Cada número es la suma de los dos de encima." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "comb1c-bin-signos",
            question: "¿Por qué se alternan los signos?",
            steps: [
              { say: "Vemos que −b elevado a un número par es positivo, y a un número impar, negativo.", tex: String.raw`(-b)^2 = b^2 \qquad (-b)^3 = -b^3` },
              { say: "Ponemos el signo según la potencia de b: par, más; impar, menos." },
            ],
            result: { say: "Los signos van +, −, +, −… por las potencias de −b." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "comb1c-bin-exponentes",
            question: "¿Cómo sé los exponentes de cada término?",
            steps: [{ say: "Empezamos con a⁵ y vamos pasando un grado de a a b: los exponentes siempre suman 5." }],
            result: { say: "a baja de 5 a 0 y b sube de 0 a 5." },
          },
          {
            id: "comb1c-bin-comprobar",
            question: "¿Cómo compruebo el desarrollo?",
            steps: [{ say: "Sustituimos a = 1 y b = 1: a la izquierda sale 0.", tex: String.raw`1 - 5 + 10 - 10 + 5 - 1 = 0` }],
            result: { say: "Cuadra: los coeficientes con su signo suman 0." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "comb1c-bin-suma",
            question: "¿Y (a + b)⁵?",
            steps: [{ say: "Usamos los mismos coeficientes, todos con signo más." }],
            result: { say: "Igual pero sin signos menos.", tex: String.raw`a^5 + 5a^4 b + 10a^3 b^2 + 10a^2 b^3 + 5ab^4 + b^5` },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-combinatoria-probabilidad",
    setId: "e1c-combinatoria",
    index: 8,
    course: "1.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "comb1c-pp-casos",
            question: "¿Qué cuenta como caso posible?",
            steps: [{ say: "Tomamos como casos posibles todas las combinaciones que pueden salir, que ya contamos antes." }],
            result: { say: "Los casos posibles son las 13 983 816 combinaciones." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "comb1c-pp-uno",
            question: "¿Por qué solo hay un caso favorable?",
            steps: [{ say: "Vemos que con una apuesta marcamos una sola combinación: solo ganamos si sale justo esa." }],
            result: { say: "Una apuesta, un caso favorable." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "comb1c-pp-cientifica",
            question: "¿Qué significa 10 elevado a −8?",
            steps: [{ say: "Movemos la coma 8 lugares a la izquierda.", tex: String.raw`7{,}15 \cdot 10^{-8} = 0{,}0000000715` }],
            result: { say: "Es notación científica para un número muy pequeño." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "comb1c-pp-interpretar",
            question: "¿Cómo se pasa a «7 entre cien millones»?",
            steps: [{ say: "Multiplicamos la probabilidad por cien millones.", tex: String.raw`7{,}15 \cdot 10^{-8} \cdot 10^{8} = 7{,}15` }],
            result: { say: "Unas 7 veces de cada cien millones de apuestas." },
          },
          {
            id: "comb1c-pp-diez",
            question: "¿Y si juego 10 apuestas distintas?",
            steps: [{ say: "Multiplicamos los casos favorables por 10.", tex: String.raw`\frac{10}{13\,983\,816} \approx 7{,}15 \cdot 10^{-7}` }],
            result: { say: "Diez veces más, pero sigue siendo casi imposible." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "comb1c-pp-semanas",
            question: "¿Cuánto tardaría en acertar jugando una vez por semana?",
            steps: [{ say: "Dividimos las combinaciones entre las 52 semanas del año.", tex: String.raw`13\,983\,816 : 52 \approx 268\,920` }],
            result: { say: "De media, unos 269 000 años." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-combinatoria-foto",
    setId: "e1c-combinatoria",
    index: 2,
    course: "1.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "coc1-foto-1a",
            question: "¿Qué es 6!?",
            steps: [
              { say: "Multiplicamos 6 · 5 · 4 · 3 · 2 · 1: cada sitio tiene una persona menos para elegir." },
            ],
            result: { say: "720." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "coc1-foto-2a",
            question: "¿Por qué un bloque?",
            steps: [
              { say: "Tratamos a la pareja como una sola pieza: quedan 5 piezas." },
            ],
            result: { say: "120 órdenes." },
          },
          {
            id: "coc1-foto-2b",
            question: "¿Por qué por 2?",
            steps: [
              { say: "Contamos que dentro del bloque pueden ir Ana-Luis o Luis-Ana." },
            ],
            result: { say: "240." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-combinatoria-comite",
    setId: "e1c-combinatoria",
    index: 5,
    course: "1.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "coc1-comite-1a",
            question: "¿Por qué separar?",
            steps: [
              { say: "Vemos que el presidente es un cargo distinto y los vocales son iguales entre sí." },
            ],
            result: { say: "Primero el presidente." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "coc1-comite-2a",
            question: "¿Por qué entre 2?",
            steps: [
              { say: "Contamos 7 · 6 parejas ordenadas, pero Ana-Luis y Luis-Ana son la misma pareja de vocales." },
            ],
            result: { say: "21." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "coc1-comite-3a",
            question: "¿Puedo empezar por los vocales?",
            steps: [
              { say: "Calculamos C(8, 2) · 6 = 28 · 6 = 168." },
            ],
            result: { say: "Sale igual." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-combinatoria-contrasenas",
    setId: "e1c-combinatoria",
    index: 6,
    course: "1.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "coc1-contrasenas-1a",
            question: "¿Por qué variaciones?",
            steps: [
              { say: "Comprobamos que ABCD y DCBA son contraseñas distintas." },
            ],
            result: { say: "Importa el orden." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "coc1-contrasenas-2a",
            question: "¿Por qué 10²?",
            steps: [
              { say: "Contamos 10 cifras posibles en cada uno de los 2 huecos." },
            ],
            result: { say: "100." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "coc1-contrasenas-3a",
            question: "¿Por qué multiplicar?",
            steps: [
              { say: "Combinamos cada bloque de letras con cada bloque de cifras." },
            ],
            result: { say: "Principio de multiplicación." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-combinatoria-poker",
    setId: "e1c-combinatoria",
    index: 9,
    course: "1.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "coc1-poker-1a",
            question: "¿Por qué combinaciones?",
            steps: [
              { say: "Comprobamos que tener las mismas cinco cartas en otro orden es la misma mano." },
            ],
            result: { say: "658 008 manos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "coc1-poker-2a",
            question: "¿Por qué 36?",
            steps: [
              { say: "Elegimos la quinta carta entre las que no son ases." },
            ],
            result: { say: "36 manos favorables." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "coc1-poker-3a",
            question: "¿Cómo se simplifica?",
            steps: [
              { say: "Dividimos 658 008 entre 36." },
            ],
            result: { say: "18 278." },
          },
        ],
      },
    ],
  },
];
