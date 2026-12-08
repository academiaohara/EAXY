import type { ExerciseDoubts } from "../doubts";

/**
 * 3.º ESO: dudas de alumno de cada ejercicio del cuaderno `e3e-fracciones`
 * (`src/components/lesson/notebook/ejercicios/eso3/FraccionesEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E3E_FRACCIONES: ExerciseDoubts[] = [
  // 1 · 0,375 = 3/8.
  {
    id: "e3e-fracciones-decimal-exacto",
    setId: "e3e-fracciones",
    index: 0,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fra3-exacto-1000",
            question: "¿Por qué se divide entre 1 000?",
            steps: [
              { say: "Contamos las cifras después de la coma: tres." },
              { say: "Leemos el número: 375 milésimas, y una milésima es 1 entre 1 000.", tex: String.raw`0{,}375 = \frac{375}{1\,000}` },
            ],
            result: { say: "Tres decimales, tres ceros en el denominador." },
          },
          {
            id: "fra3-exacto-otro",
            question: "¿Y si fuera 0,25?",
            steps: [
              { say: "Contamos dos decimales: centésimas.", tex: String.raw`0{,}25 = \frac{25}{100} = \frac{1}{4}` },
            ],
            result: { say: "Ponemos un 1 con tantos ceros como decimales." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fra3-exacto-por-que-5",
            question: "¿Por qué simplificamos entre 5?",
            steps: [
              { say: "Vemos que 375 acaba en 5 y 1 000 en 0: los dos son divisibles entre 5.", tex: String.raw`\frac{375 : 5}{1\,000 : 5} = \frac{75}{200}` },
              { say: "Repetimos con 25, porque 75 y 200 son múltiplos de 25.", tex: String.raw`\frac{75 : 25}{200 : 25} = \frac{3}{8}` },
            ],
            result: { say: "Dividimos arriba y abajo por divisores comunes hasta que no quede ninguno." },
          },
          {
            id: "fra3-exacto-de-una",
            question: "¿Se puede simplificar de una vez?",
            steps: [
              { say: "Usamos el divisor común más grande, 125.", tex: String.raw`\frac{375 : 125}{1\,000 : 125} = \frac{3}{8}` },
            ],
            result: { say: "Sí: con el m.c.d., 125, sale directamente." },
          },
          {
            id: "fra3-exacto-comprobar",
            question: "¿Cómo compruebo que 3/8 es 0,375?",
            steps: [
              { say: "Dividimos 3 entre 8.", tex: String.raw`3 : 8 = 0{,}375` },
            ],
            result: { say: "Sale el número del enunciado." },
          },
        ],
      },
    ],
  },

  // 2 · 0,3636… = 4/11.
  {
    id: "e3e-fracciones-puro",
    setId: "e3e-fracciones",
    index: 1,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fra3-puro-periodo",
            question: "¿Qué es el periodo?",
            steps: [
              { say: "Buscamos el grupo de cifras que se repite sin parar: 36, 36, 36…" },
              { say: "Lo marcamos con una raya encima.", tex: String.raw`0{,}\overline{36}` },
            ],
            result: { say: "El periodo es 36, de dos cifras." },
          },
          {
            id: "fra3-puro-n",
            question: "¿Para qué lo llamamos N?",
            steps: [
              { say: "Le ponemos nombre para poder hacer cuentas con él como en una ecuación." },
            ],
            result: { say: "N es la fracción que buscamos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fra3-puro-100",
            question: "¿Por qué por 100 y no por 10?",
            steps: [
              { say: "Multiplicamos por 100 y la coma se mueve dos lugares: justo un periodo entero." },
              { say: "Probamos con 10 y vemos que la cola no coincide.", tex: String.raw`10N = 3{,}6363\ldots` },
            ],
            result: { say: "Tantos ceros como cifras tiene el periodo." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fra3-puro-restar",
            question: "¿Por qué desaparece la cola al restar?",
            steps: [
              { say: "Escribimos los dos números uno debajo del otro.", tex: String.raw`36{,}3636\ldots - 0{,}3636\ldots` },
              { say: "Vemos que detrás de la coma tienen exactamente las mismas cifras: se anulan." },
            ],
            result: { say: "Nos queda un número entero: 36." },
          },
          {
            id: "fra3-puro-99",
            question: "¿Por qué 100N − N es 99N?",
            steps: [
              { say: "Contamos: 100 veces N menos una vez N son 99 veces N, como 100 manzanas menos 1." },
            ],
            result: { say: "100N − N = 99N." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "fra3-puro-simplificar",
            question: "¿Por qué entre 9?",
            steps: [
              { say: "Comprobamos que 36 y 99 son múltiplos de 9.", tex: String.raw`36 : 9 = 4 \qquad 99 : 9 = 11` },
            ],
            result: { say: "36/99 = 4/11." },
          },
          {
            id: "fra3-puro-truco",
            question: "¿Hay un truco más rápido?",
            steps: [
              { say: "Ponemos el periodo arriba y tantos nueves como cifras tenga abajo.", tex: String.raw`0{,}\overline{36} = \frac{36}{99}` },
            ],
            result: { say: "Sí, y sale de este mismo razonamiento." },
          },
        ],
      },
    ],
  },

  // 3 · 3/5 de 2/3 de 450 = 180.
  {
    id: "e3e-fracciones-operador",
    setId: "e3e-fracciones",
    index: 2,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fra3-op-dos-tercios",
            question: "¿Cómo se calculan los 2/3 de 450?",
            steps: [
              { say: "Dividimos entre 3 para tener un tercio.", tex: String.raw`450 : 3 = 150` },
              { say: "Tomamos dos tercios.", tex: String.raw`150 \cdot 2 = 300` },
            ],
            result: { say: "Dividimos entre el de abajo y multiplicamos por el de arriba." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fra3-op-de-300",
            question: "¿Por qué los 3/5 se hacen sobre 300 y no sobre 450?",
            steps: [
              { say: "Leemos el enunciado: «los 3/5 de los 2/3». El «de» dice sobre qué se aplica." },
              { say: "Calculamos sobre lo que ha salido antes.", tex: String.raw`300 : 5 = 60 \qquad 60 \cdot 3 = 180` },
            ],
            result: { say: "Se aplica sobre el resultado anterior." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fra3-op-producto",
            question: "¿Por qué «de» se convierte en multiplicar?",
            steps: [
              { say: "Calculamos 2/3 de 450 multiplicando, y luego multiplicamos otra vez por 3/5." },
              { say: "Juntamos las dos multiplicaciones en una.", tex: String.raw`\frac{3}{5} \cdot \frac{2}{3} = \frac{6}{15}` },
            ],
            result: { say: "Fracción de fracción es el producto de las fracciones." },
          },
          {
            id: "fra3-op-simplificar",
            question: "¿Cómo pasa 6/15 a 2/5?",
            steps: [
              { say: "Dividimos arriba y abajo entre 3.", tex: String.raw`\frac{6 : 3}{15 : 3} = \frac{2}{5}` },
              { say: "Calculamos los 2/5 de 450.", tex: String.raw`450 : 5 \cdot 2 = 180` },
            ],
            result: { say: "Sale lo mismo, 180, en un solo paso." },
          },
        ],
      },
    ],
  },

  // 4 · 3/4 : (1/2 − 1/3) − 2 = 5/2.
  {
    id: "e3e-fracciones-combinadas",
    setId: "e3e-fracciones",
    index: 3,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fra3-comb-comun",
            question: "¿Por qué no se pueden restar 1/2 y 1/3 directamente?",
            steps: [
              { say: "Vemos que son trozos de distinto tamaño: medios y tercios." },
              { say: "Partimos los dos en sextos para que sean trozos iguales.", tex: String.raw`\frac{1}{2} = \frac{3}{6} \qquad \frac{1}{3} = \frac{2}{6}` },
              { say: "Restamos los numeradores.", tex: String.raw`\frac{3}{6} - \frac{2}{6} = \frac{1}{6}` },
            ],
            result: { say: "Para sumar o restar hace falta el mismo denominador." },
          },
          {
            id: "fra3-comb-6",
            question: "¿Por qué 6?",
            steps: [
              { say: "Buscamos el número más pequeño que sea múltiplo de 2 y de 3: el m.c.m." },
            ],
            result: { say: "m.c.m.(2, 3) = 6." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fra3-comb-dividir",
            question: "¿Cómo se dividen fracciones?",
            steps: [
              { say: "Multiplicamos por la inversa de la segunda: damos la vuelta a 1/6.", tex: String.raw`\frac{3}{4} : \frac{1}{6} = \frac{3}{4} \cdot \frac{6}{1} = \frac{18}{4}` },
              { say: "Simplificamos entre 2.", tex: String.raw`\frac{18}{4} = \frac{9}{2}` },
            ],
            result: { say: "Dividir es multiplicar por la inversa." },
          },
          {
            id: "fra3-comb-por-que-invertir",
            question: "¿Por qué se le da la vuelta?",
            steps: [
              { say: "Pensamos qué significa dividir entre 1/6: cuántos sextos caben." },
              { say: "Vemos que en cada unidad caben 6 sextos, así que dividir entre 1/6 es multiplicar por 6." },
            ],
            result: { say: "Dividir entre una fracción es multiplicar por su inversa." },
          },
          {
            id: "fra3-comb-orden",
            question: "¿Por qué la división va antes que la resta?",
            steps: [
              { say: "Seguimos la prioridad: paréntesis, después multiplicaciones y divisiones, al final sumas y restas." },
            ],
            result: { say: "Igual que con números enteros." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fra3-comb-2-4",
            question: "¿Por qué el 2 se convierte en 4/2?",
            steps: [
              { say: "Escribimos el 2 con denominador 2 para poder restarlo.", tex: String.raw`2 = \frac{4}{2}` },
              { say: "Restamos.", tex: String.raw`\frac{9}{2} - \frac{4}{2} = \frac{5}{2}` },
            ],
            result: { say: "Un entero también es una fracción con el denominador que necesitemos." },
          },
        ],
      },
    ],
  },

  // 5 · 200 € +10 % y −10 % → 198 €.
  {
    id: "e3e-fracciones-porcentaje",
    setId: "e3e-fracciones",
    index: 4,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fra3-por-110",
            question: "¿Por qué subir un 10 % es multiplicar por 1,10?",
            steps: [
              { say: "Sumamos el 10 % al 100 % del precio: nos queda el 110 %." },
              { say: "Escribimos 110 % como decimal.", tex: String.raw`\frac{110}{100} = 1{,}10` },
            ],
            result: { say: "Precio más su 10 % es precio por 1,10." },
          },
          {
            id: "fra3-por-sumar",
            question: "¿No es más fácil sumar el 10 %?",
            steps: [
              { say: "Calculamos el 10 % de 200 y lo sumamos.", tex: String.raw`200 + 20 = 220` },
            ],
            result: { say: "Sale igual; multiplicar por 1,10 lo hace en una cuenta." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fra3-por-220",
            question: "¿Por qué la bajada se calcula sobre 220?",
            steps: [
              { say: "Aplicamos la bajada al precio que hay en ese momento, que ya es 220 €." },
              { say: "Calculamos el 10 % de 220: es 22, más que los 20 que subió.", tex: String.raw`220 - 22 = 198` },
            ],
            result: { say: "El mismo porcentaje de un número mayor es más dinero." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fra3-por-indices",
            question: "¿Por qué se multiplican los índices?",
            steps: [
              { say: "Multiplicamos primero por 1,10 y luego por 0,90: es como multiplicar por los dos a la vez.", tex: String.raw`1{,}10 \cdot 0{,}90 = 0{,}99` },
              { say: "Leemos 0,99 como el 99 %: nos queda un 1 % menos." },
            ],
            result: { say: "Índice total 0,99: baja un 1 %." },
          },
        ],
      },
    ],
  },

  // 6 · 1,2333… = 37/30.
  {
    id: "e3e-fracciones-mixto",
    setId: "e3e-fracciones",
    index: 5,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fra3-mixto-que-es",
            question: "¿Qué lo hace periódico mixto?",
            steps: [
              { say: "Vemos que después de la coma hay un 2 que no se repite y luego treses sin fin." },
              { say: "Llamamos anteperiodo a ese 2, y periodo al 3." },
            ],
            result: { say: "Mixto: hay cifras antes del periodo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fra3-mixto-dos-multiplos",
            question: "¿Por qué ahora hacen falta dos multiplicaciones?",
            steps: [
              { say: "Multiplicamos por 10 para dejar la coma justo antes del periodo.", tex: String.raw`10N = 12{,}333\ldots` },
              { say: "Multiplicamos por 100 para dejarla después de un periodo.", tex: String.raw`100N = 123{,}333\ldots` },
              { say: "Necesitamos los dos porque N tiene el 2 delante, que estropearía la resta." },
            ],
            result: { say: "Buscamos dos números con la misma cola de treses." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fra3-mixto-111",
            question: "¿De dónde salen el 90 y el 111?",
            steps: [
              { say: "Restamos las N.", tex: String.raw`100N - 10N = 90N` },
              { say: "Restamos los números: los treses se anulan.", tex: String.raw`123{,}333\ldots - 12{,}333\ldots = 111` },
            ],
            result: { say: "90N = 111." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "fra3-mixto-simplificar",
            question: "¿Cómo sé que se simplifica entre 3?",
            steps: [
              { say: "Sumamos las cifras de 111: 3, múltiplo de 3. Las de 90: 9, también." },
              { say: "Dividimos.", tex: String.raw`111 : 3 = 37 \qquad 90 : 3 = 30` },
            ],
            result: { say: "111/90 = 37/30." },
          },
          {
            id: "fra3-mixto-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Dividimos 37 entre 30.", tex: String.raw`37 : 30 = 1{,}2333\ldots` },
            ],
            result: { say: "Sale el número del enunciado." },
          },
        ],
      },
    ],
  },
];
