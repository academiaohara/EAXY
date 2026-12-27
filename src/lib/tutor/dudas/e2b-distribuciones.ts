import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º Bachillerato · Distribuciones: dudas de alumno de cada ejercicio del cuaderno
 * `e2b-distribuciones` (`src/components/lesson/notebook/ejercicios/bach2/DistribucionesEjercicios.tsx`). Una entrada
 * por ejercicio, con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2B_DISTRIBUCIONES: ExerciseDoubts[] = [
  {
    id: "e2b-distribuciones-discreta",
    setId: "e2b-distribuciones",
    index: 0,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "dist-disc-que-es",
            question: "¿Qué es una variable aleatoria?",
            steps: [
              { say: "Asignamos un número a cada resultado del experimento: aquí, cuántas caras salen." },
              { say: "Vemos que X solo puede valer 0, 1 o 2: por eso es discreta." },
              { say: "Llamamos distribución a la lista de valores con su probabilidad." },
            ],
            result: { say: "Una variable aleatoria convierte resultados del azar en números." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "dist-disc-cx-xc",
            question: "¿Por qué CX y XC cuentan por separado?",
            steps: [
              { say: "Distinguimos las monedas: la primera y la segunda." },
              { say: "Vemos que «cara en la primera y cruz en la segunda» es distinto de lo contrario, aunque los dos den una cara." },
            ],
            result: { say: "Son dos resultados distintos, y por eso una cara tiene probabilidad 2/4." },
          },
          {
            id: "dist-disc-suma-1",
            question: "¿Cómo sé que la distribución está bien?",
            steps: [{ say: "Sumamos las probabilidades: tienen que dar 1.", tex: String.raw`\frac{1}{4} + \frac{1}{2} + \frac{1}{4} = 1` }],
            result: { say: "Suman 1: no falta ni sobra ningún caso." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dist-disc-media",
            question: "¿Por qué la media se calcula multiplicando por la probabilidad?",
            steps: [
              { say: "Imaginamos lanzar 4 veces las dos monedas: esperamos una vez 0 caras, dos veces 1 y una vez 2." },
              { say: "Hacemos la media de esos resultados.", tex: String.raw`\frac{0 + 1 + 1 + 2}{4} = 1` },
              { say: "Vemos que es lo mismo que multiplicar cada valor por su probabilidad y sumar." },
            ],
            result: { say: "Es una media ponderada: cada valor pesa según lo probable que sea." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dist-disc-4",
            question: "¿De dónde sale el 4 de la varianza?",
            steps: [
              { say: "Elevamos cada valor al cuadrado.", tex: String.raw`0^2 = 0 \qquad 1^2 = 1 \qquad 2^2 = 4` },
              { say: "Multiplicamos por las probabilidades y sumamos.", tex: String.raw`0 + \frac{1}{2} + 1 = 1{,}5` },
              { say: "Restamos el cuadrado de la media.", tex: String.raw`1{,}5 - 1 = 0{,}5` },
            ],
            result: { say: "El 4 es 2 al cuadrado.", tex: String.raw`\sigma^2 = 0{,}5` },
          },
          {
            id: "dist-disc-sigma",
            question: "¿Y la desviación típica?",
            steps: [{ say: "Hacemos la raíz de la varianza.", tex: String.raw`\sigma = \sqrt{0{,}5} \approx 0{,}71` }],
            result: { say: "Unos 0,71 caras." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "dist-disc-binomial",
            question: "¿Es también una binomial?",
            steps: [
              { say: "Vemos que son 2 pruebas iguales con éxito, cara, de probabilidad 0,5." },
              { say: "Calculamos con las fórmulas de la binomial.", tex: String.raw`\mu = 2 \cdot 0{,}5 = 1 \qquad \sigma^2 = 2 \cdot 0{,}5 \cdot 0{,}5 = 0{,}5` },
            ],
            result: { say: "Sí, es una B(2; 0,5), y las fórmulas dan lo mismo." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-distribuciones-binomial",
    setId: "e2b-distribuciones",
    index: 1,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "dist-bin-notacion",
            question: "¿Qué significa B(5; 0,3)?",
            steps: [
              { say: "Leemos el primer número: repetimos 5 veces la misma prueba." },
              { say: "Leemos el segundo: en cada prueba, el éxito tiene probabilidad 0,3. X cuenta los éxitos." },
            ],
            result: { say: "5 pruebas independientes con probabilidad de éxito 0,3." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "dist-bin-combinatorio",
            question: "¿Para qué está el número combinatorio?",
            steps: [
              { say: "Vemos que los 2 éxitos pueden caer en distintas pruebas: la 1.ª y la 2.ª, la 1.ª y la 3.ª…" },
              { say: "Contamos cuántas posiciones hay para colocarlos.", tex: String.raw`\binom{5}{2} = 10` },
            ],
            result: { say: "Cuenta de cuántas formas pueden repartirse los éxitos entre las pruebas." },
          },
          {
            id: "dist-bin-potencias",
            question: "¿Por qué p elevado a k y (1 − p) elevado a n − k?",
            steps: [
              { say: "Multiplicamos las probabilidades de una secuencia concreta, porque las pruebas son independientes." },
              { say: "Ponemos 0,3 por cada éxito y 0,7 por cada fracaso.", tex: String.raw`0{,}3 \cdot 0{,}3 \cdot 0{,}7 \cdot 0{,}7 \cdot 0{,}7` },
            ],
            result: { say: "Es la probabilidad de una secuencia con k éxitos y n − k fracasos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dist-bin-07",
            question: "¿De dónde sale el 0,7 elevado a 3?",
            steps: [
              { say: "Calculamos la probabilidad de fracaso.", tex: String.raw`1 - 0{,}3 = 0{,}7` },
              { say: "Contamos los fracasos: 5 pruebas menos 2 éxitos.", tex: String.raw`5 - 2 = 3` },
            ],
            result: { say: "Tres fracasos de probabilidad 0,7." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dist-bin-operar",
            question: "¿Cómo sale 0,3087?",
            steps: [
              { say: "Calculamos las potencias.", tex: String.raw`0{,}3^2 = 0{,}09 \qquad 0{,}7^3 = 0{,}343` },
              { say: "Multiplicamos todo.", tex: String.raw`10 \cdot 0{,}09 = 0{,}9 \qquad 0{,}9 \cdot 0{,}343 = 0{,}3087` },
            ],
            result: { say: "Diez por 0,09 por 0,343.", tex: String.raw`P(X = 2) = 0{,}3087` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "dist-bin-ninguno",
            question: "¿Y la probabilidad de no tener ningún éxito?",
            steps: [{ say: "Ponemos k = 0: solo quedan los cinco fracasos.", tex: String.raw`P(X = 0) = 0{,}7^5 \approx 0{,}1681` }],
            result: { say: "Unos 0,168." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-distribuciones-media-binomial",
    setId: "e2b-distribuciones",
    index: 3,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "dist-mb-sin-tabla",
            question: "¿Hay que hacer la tabla de 101 valores?",
            steps: [{ say: "Usamos las fórmulas de la binomial, que dan la media y la desviación sin listar los valores." }],
            result: { say: "No: para la binomial hay fórmulas directas." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "dist-mb-np",
            question: "¿Por qué la media es n por p?",
            steps: [
              { say: "Pensamos en 100 pruebas con éxito el 20 % de las veces." },
              { say: "Esperamos, de media, el 20 % de 100.", tex: String.raw`100 \cdot 0{,}2 = 20` },
            ],
            result: { say: "Es lo que el sentido común espera: la proporción de éxitos por las pruebas." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dist-mb-q",
            question: "¿Qué es q?",
            steps: [{ say: "Llamamos q a la probabilidad de fracaso.", tex: String.raw`q = 1 - p = 1 - 0{,}2 = 0{,}8` }],
            result: { say: "q es 1 − p." },
          },
          {
            id: "dist-mb-16",
            question: "¿Cómo sale 16 dentro de la raíz?",
            steps: [
              { say: "Multiplicamos los tres números.", tex: String.raw`100 \cdot 0{,}2 = 20 \qquad 20 \cdot 0{,}8 = 16` },
              { say: "Hacemos la raíz.", tex: String.raw`\sqrt{16} = 4` },
            ],
            result: { say: "npq es la varianza, 16; su raíz es la desviación, 4." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "dist-mb-interpretar",
            question: "¿Qué me dicen μ = 20 y σ = 4?",
            steps: [{ say: "Esperamos unos 20 éxitos, y lo normal es que salgan entre 16 y 24, a una desviación de la media." }],
            result: { say: "La mayoría de las veces el número de éxitos estará cerca de 20, a unas 4 unidades." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-distribuciones-tipificar",
    setId: "e2b-distribuciones",
    index: 4,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "dist-tip-notacion",
            question: "¿Qué significa N(170, 10)?",
            steps: [
              { say: "Leemos el primer número como la media: 170 cm." },
              { say: "Leemos el segundo como la desviación típica: 10 cm." },
            ],
            result: { say: "Normal de media 170 y desviación 10." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "dist-tip-para-que",
            question: "¿Para qué sirve tipificar?",
            steps: [
              { say: "Vemos que solo tenemos tabla para la N(0, 1), no una para cada media y desviación." },
              { say: "Restamos la media y dividimos entre la desviación: así pasamos cualquier normal a la N(0, 1)." },
            ],
            result: { say: "Tipificar traduce el problema a la normal estándar, que es la de la tabla." },
          },
          {
            id: "dist-tip-15",
            question: "¿Qué significa Z = 1,5?",
            steps: [
              { say: "Calculamos cuánto se separa 185 de la media.", tex: String.raw`185 - 170 = 15` },
              { say: "Lo medimos en desviaciones.", tex: String.raw`\frac{15}{10} = 1{,}5` },
            ],
            result: { say: "185 cm está una desviación y media por encima de la media." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dist-tip-tabla",
            question: "¿Cómo se busca 1,5 en la tabla?",
            steps: [
              { say: "Buscamos la fila de 1,5 y la columna de 0,00.", tex: String.raw`1{,}5 + 0{,}00` },
              { say: "Leemos el área a la izquierda.", tex: String.raw`0{,}9332` },
            ],
            result: { say: "La tabla da directamente el área a la izquierda." },
          },
          {
            id: "dist-tip-mas",
            question: "¿Y los que miden más de 185?",
            steps: [{ say: "Restamos de 1, porque el área total es 1.", tex: String.raw`1 - 0{,}9332 = 0{,}0668` }],
            result: { say: "Un 6,68 %." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "dist-tip-igual",
            question: "¿Y los que miden exactamente 185?",
            steps: [{ say: "Recordamos que en una distribución continua un punto aislado no tiene área." }],
            result: { say: "Su probabilidad es 0: da igual poner menor o menor o igual." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-distribuciones-entre-dos",
    setId: "e2b-distribuciones",
    index: 7,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "dist-ent-como",
            question: "¿Cómo se calcula una probabilidad entre dos valores?",
            steps: [{ say: "Restamos el área a la izquierda del mayor menos el área a la izquierda del menor." }],
            result: { say: "Entre a y b es lo que hay hasta b menos lo que hay hasta a." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "dist-ent-tipificar",
            question: "¿Cómo salen −1 y 1?",
            steps: [
              { say: "Tipificamos 160.", tex: String.raw`\frac{160 - 170}{10} = -1` },
              { say: "Tipificamos 180.", tex: String.raw`\frac{180 - 170}{10} = 1` },
            ],
            result: { say: "Están a una desviación por debajo y por encima de la media." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dist-ent-negativos",
            question: "¿Por qué no buscamos −1 directamente en la tabla?",
            steps: [
              { say: "Vemos que la tabla solo trae valores positivos." },
              { say: "Usamos la simetría de la campana: el área a la izquierda de −1 es igual a la de la derecha de 1.", tex: String.raw`P(Z < -1) = 1 - 0{,}8413 = 0{,}1587` },
            ],
            result: { say: "Por simetría, los negativos se calculan con los positivos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dist-ent-atajo",
            question: "¿Hay un atajo para intervalos simétricos?",
            steps: [{ say: "Usamos que las dos colas son iguales.", tex: String.raw`2 \cdot 0{,}8413 - 1 = 0{,}6826` }],
            result: { say: "Entre −k y k: dos veces el área hasta k, menos 1." },
          },
          {
            id: "dist-ent-regla",
            question: "¿Pasa siempre lo del 68 %?",
            steps: [
              { say: "Vemos que no depende de la media ni de la desviación, porque tras tipificar siempre queda entre −1 y 1." },
              { say: "Calculamos a dos desviaciones con la tabla.", tex: String.raw`2 \cdot 0{,}9772 - 1 = 0{,}9544` },
            ],
            result: { say: "Sí: en toda normal, cerca del 68 % a una desviación y el 95 % a dos." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "dist-ent-personas",
            question: "¿Cuántas personas serían de cada 1 000?",
            steps: [{ say: "Multiplicamos la proporción por 1 000.", tex: String.raw`0{,}6826 \cdot 1\,000 \approx 683` }],
            result: { say: "Unas 683 de cada 1 000." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-distribuciones-intervalo",
    setId: "e2b-distribuciones",
    index: 8,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "dist-ic-que-es",
            question: "¿Qué es un intervalo de confianza?",
            steps: [
              { say: "Vemos que la media de la muestra, 50, no tiene por qué ser la media de toda la población." },
              { say: "Damos un intervalo alrededor de 50 que, con un 95 % de confianza, contiene la media real." },
            ],
            result: { say: "Un rango de valores donde confiamos que esté la media de la población." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "dist-ic-196",
            question: "¿De dónde sale el 1,96?",
            steps: [
              { say: "Dejamos el 95 % en el centro: sobra un 5 %, un 2,5 % en cada cola." },
              { say: "Buscamos en la tabla el valor con área 0,975 a su izquierda.", tex: String.raw`P(Z < 1{,}96) = 0{,}975` },
            ],
            result: { say: "1,96 deja un 95 % entre −1,96 y 1,96." },
          },
          {
            id: "dist-ic-alfa",
            question: "¿Qué es α?",
            steps: [{ say: "Llamamos α a lo que dejamos fuera: con un 95 % de confianza, α = 0,05, y la mitad en cada cola.", tex: String.raw`\frac{\alpha}{2} = 0{,}025` }],
            result: { say: "α es 1 menos el nivel de confianza." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dist-ic-raiz-n",
            question: "¿Por qué se divide entre la raíz de 100?",
            steps: [
              { say: "Recordamos que las medias de muestras varían menos que los datos sueltos." },
              { say: "Calculamos la desviación de la media muestral.", tex: String.raw`\frac{\sigma}{\sqrt{n}} = \frac{10}{10} = 1` },
            ],
            result: { say: "La media de 100 datos se desvía 10 veces menos que un dato suelto." },
          },
          {
            id: "dist-ic-mas-muestra",
            question: "¿Y si la muestra fuera de 400?",
            steps: [{ say: "Recalculamos el error.", tex: String.raw`1{,}96 \cdot \frac{10}{\sqrt{400}} = 1{,}96 \cdot 0{,}5 = 0{,}98` }],
            result: { say: "Cuatro veces más muestra reduce el error a la mitad." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dist-ic-extremos",
            question: "¿Cómo salen 48,04 y 51,96?",
            steps: [{ say: "Restamos y sumamos el error a la media.", tex: String.raw`50 - 1{,}96 = 48{,}04 \qquad 50 + 1{,}96 = 51{,}96` }],
            result: { say: "Media de la muestra más y menos el error." },
          },
          {
            id: "dist-ic-99",
            question: "¿Y al 99 %?",
            steps: [
              { say: "Usamos el valor crítico del 99 %, más grande.", tex: String.raw`z_{\alpha/2} = 2{,}575` },
              { say: "Calculamos el intervalo.", tex: String.raw`(50 - 2{,}575;\ 50 + 2{,}575) = (47{,}425;\ 52{,}575)` },
            ],
            result: { say: "Más confianza exige un intervalo más ancho." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "dist-ic-seguro",
            question: "¿Seguro que la media real está dentro?",
            steps: [{ say: "Pensamos en repetir el muestreo muchas veces: unos 95 de cada 100 intervalos contendrían la media real." }],
            result: { say: "No es seguro: es un 95 % de confianza, no un 100 %." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-distribuciones-monedas",
    setId: "e2b-distribuciones",
    index: 2,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dsb2-monedas-1a",
            question: "¿Cómo sale 8X?",
            steps: [
              { say: "Juntamos 5X + 3X." },
            ],
            result: { say: "8X − 12." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dsb2-monedas-2a",
            question: "¿Por qué 2?",
            steps: [
              { say: "Calculamos la media de una binomial: n por p." },
            ],
            result: { say: "2 caras de media." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dsb2-monedas-3a",
            question: "¿Es favorable?",
            steps: [
              { say: "Comparamos con 0: ganamos 4 € de media cada partida." },
            ],
            result: { say: "Sí." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-distribuciones-densidad",
    setId: "e2b-distribuciones",
    index: 5,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dsb2-densidad-1a",
            question: "¿Por qué igual a 1?",
            steps: [
              { say: "Recordamos que la probabilidad de todo el espacio es 1, y en una continua es el área." },
            ],
            result: { say: "2k = 1." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dsb2-densidad-2a",
            question: "¿Y además?",
            steps: [
              { say: "Comprobamos que f no es negativa en [0, 2] con k = 1/2." },
            ],
            result: { say: "Es densidad." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dsb2-densidad-3a",
            question: "¿Por qué solo 1/4?",
            steps: [
              { say: "Vemos que la densidad crece: hay más probabilidad a la derecha." },
            ],
            result: { say: "1/4 < 1/2." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-distribuciones-normal-notas",
    setId: "e2b-distribuciones",
    index: 6,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dsb2-normal-notas-1a",
            question: "¿Qué es tipificar?",
            steps: [
              { say: "Restamos la media y dividimos entre la desviación: medimos cuántas desviaciones está por encima." },
            ],
            result: { say: "Una desviación." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dsb2-normal-notas-2a",
            question: "¿Por qué restar de 1?",
            steps: [
              { say: "Leemos que la tabla da el área a la izquierda, y queremos la de la derecha." },
            ],
            result: { say: "0,1587." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-distribuciones-aproximar",
    setId: "e2b-distribuciones",
    index: 9,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dsb2-aproximar-1a",
            question: "¿Por qué se puede aproximar?",
            steps: [
              { say: "Comprobamos que np = 120 y n(1 − p) = 600 son mayores que 5." },
            ],
            result: { say: "Normal N(120, 10)." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dsb2-aproximar-2a",
            question: "¿Por qué 109,5?",
            steps: [
              { say: "Ensanchamos medio punto cada extremo para que los valores 110 y 130 entren enteros." },
            ],
            result: { say: "Corrección de continuidad." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dsb2-aproximar-3a",
            question: "¿Por qué 2 · 0,8531 − 1?",
            steps: [
              { say: "Usamos la simetría: el área entre −z y z es dos veces el área hasta z menos 1." },
            ],
            result: { say: "0,7062." },
          },
        ],
      },
    ],
  },
];
