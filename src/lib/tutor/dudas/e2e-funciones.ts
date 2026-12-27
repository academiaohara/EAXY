import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º de ESO: dudas de alumno de cada ejercicio del cuaderno `e2e-funciones`
 * (`src/components/lesson/notebook/ejercicios/eso2/FuncionesEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2E_FUNCIONES: ExerciseDoubts[] = [
  /* 0 · Tabla de valores de y = 2x − 1. */
  {
    id: "e2e-funciones-tabla",
    setId: "e2e-funciones",
    index: 0,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fun2-tabla-que-es",
            question: "¿Qué es una tabla de valores?",
            steps: [
              { say: "Elegimos varios valores de x." },
              { say: "Calculamos con la fórmula el valor de y que le toca a cada uno." },
            ],
            result: { say: "Es una lista de parejas (x, y) que cumplen la fórmula." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fun2-tabla-menos-uno",
            question: "¿Cómo sale −3 con x = −1?",
            steps: [
              { say: "Multiplicamos 2 por −1.", tex: String.raw`2 \cdot (-1) = -2` },
              { say: "Restamos 1.", tex: String.raw`-2 - 1 = -3` },
            ],
            result: { say: "Con x = −1, y = −3." },
          },
          {
            id: "fun2-tabla-que-valores",
            question: "¿Qué valores de x elijo?",
            steps: [
              { say: "Elegimos números pequeños y fáciles: −1, 0, 1, 2." },
              { say: "Nos valen cualquiera, pero así las cuentas son sencillas." },
            ],
            result: { say: "Cualquier x sirve; los pequeños son más cómodos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fun2-tabla-tercer-punto",
            question: "¿Para qué calcular más puntos si bastan dos?",
            steps: [
              { say: "Trazamos una recta con dos puntos, pero si uno está mal no lo notamos." },
              { say: "Comprobamos con un tercero: si no queda alineado, hay un error." },
            ],
            result: { say: "El punto de más sirve para detectar errores." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fun2-tabla-recta",
            question: "¿Por qué sale una recta?",
            steps: [
              { say: "Vemos que cada vez que x sube 1, y sube 2." },
              { say: "Nos sale siempre el mismo escalón, así que los puntos quedan alineados." },
            ],
            result: { say: "Las fórmulas del tipo y = mx + n dan rectas." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "fun2-tabla-unir",
            question: "¿Puedo unir los puntos con una línea?",
            steps: [
              { say: "Probamos con x = 0,5: y = 0, y vemos que cae en la recta." },
            ],
            result: { say: "Sí: x puede tomar cualquier valor, también decimales." },
          },
        ],
      },
    ],
  },

  /* 1 · Naranjas: 4,50 € por 3 kg → y = 1,5x. */
  {
    id: "e2e-funciones-proporcionalidad",
    setId: "e2e-funciones",
    index: 1,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fun2-prop-x-y",
            question: "¿Qué es x y qué es y?",
            steps: [
              { say: "Llamamos x a los kilos que compramos." },
              { say: "Llamamos y a lo que pagamos." },
            ],
            result: { say: "x: kilos. y: euros." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fun2-prop-dividir",
            question: "¿Por qué dividimos 4,50 entre 3?",
            steps: [
              { say: "Buscamos cuánto cuesta 1 kilo." },
              { say: "Repartimos el precio entre los 3 kilos.", tex: String.raw`4{,}50 : 3 = 1{,}50` },
            ],
            result: { say: "Un kilo cuesta 1,50 €." },
          },
          {
            id: "fun2-prop-pendiente",
            question: "¿Por qué el precio de un kilo es la pendiente?",
            steps: [
              { say: "Vemos que cada kilo más el precio sube 1,50 €." },
              { say: "Llamamos pendiente a lo que sube y cuando x aumenta 1." },
            ],
            result: { say: "m = 1,5." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fun2-prop-origen",
            question: "¿Por qué no hay número sumado?",
            steps: [
              { say: "Pensamos en 0 kg: no pagamos nada." },
              { say: "Vemos que la recta pasa por (0, 0), así que no sumamos nada." },
            ],
            result: { say: "Es de proporcionalidad: y = 1,5x." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "fun2-prop-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Sustituimos x = 3.", tex: String.raw`1{,}5 \cdot 3 = 4{,}5` },
            ],
            result: { say: "Da 4,50 €, el precio del enunciado." },
          },
        ],
      },
    ],
  },

  /* 2 · Recta por (0, 2) y (3, 8): y = 2x + 2. */
  {
    id: "e2e-funciones-pendiente-ordenada",
    setId: "e2e-funciones",
    index: 3,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fun2-pend-m-n",
            question: "¿Qué son m y n en y = mx + n?",
            steps: [
              { say: "Llamamos m a la pendiente: cuánto sube la recta por cada paso a la derecha." },
              { say: "Llamamos n a la ordenada en el origen: dónde corta al eje vertical." },
            ],
            result: { say: "Con m y n la recta queda escrita." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fun2-pend-n-directa",
            question: "¿Por qué n = 2 sin hacer cuentas?",
            steps: [
              { say: "Vemos que el punto (0, 2) tiene x = 0: está sobre el eje vertical." },
              { say: "Sustituimos x = 0 en y = mx + n y nos queda y = n." },
            ],
            result: { say: "La recta corta al eje en 2: n = 2." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fun2-pend-sube-avanza",
            question: "¿Qué es «lo que sube entre lo que avanza»?",
            steps: [
              { say: "Vamos de (0, 2) a (3, 8): avanzamos 3 y subimos 6." },
              { say: "Dividimos.", tex: String.raw`6 : 3 = 2` },
            ],
            result: { say: "Por cada paso a la derecha sube 2: m = 2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fun2-pend-juntar",
            question: "¿Dónde va cada número?",
            steps: [
              { say: "Ponemos m delante de la x y n sumando al final.", tex: String.raw`y = 2x + 2` },
            ],
            result: { say: "y = 2x + 2." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "fun2-pend-comprobar",
            question: "¿Cómo compruebo que está bien?",
            steps: [
              { say: "Sustituimos x = 3.", tex: String.raw`2 \cdot 3 + 2 = 8` },
              { say: "Vemos que da 8, como el punto (3, 8)." },
            ],
            result: { say: "La recta pasa por los dos puntos." },
          },
        ],
      },
    ],
  },

  /* 3 · Leer una gráfica: crece, decrece, máximo (3, 6), mínimo (7, 1). */
  {
    id: "e2e-funciones-leer-grafica",
    setId: "e2e-funciones",
    index: 4,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fun2-leer-crece",
            question: "¿Qué significa que una función crece?",
            steps: [
              { say: "Avanzamos hacia la derecha." },
              { say: "Vemos que la línea sube: los valores de y aumentan." },
            ],
            result: { say: "Crece cuando, al ir a la derecha, la gráfica sube." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fun2-leer-direccion",
            question: "¿Por qué de izquierda a derecha?",
            steps: [
              { say: "Leemos así porque x aumenta hacia la derecha." },
              { say: "Vemos que, leyendo al revés, lo que baja parecería subir." },
            ],
            result: { say: "Siempre se lee en el sentido en que crece x." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fun2-leer-tramos",
            question: "¿Los tramos se dan con la x o con la y?",
            steps: [
              { say: "Damos los tramos con la x: de dónde a dónde vamos en horizontal." },
              { say: "Leemos 0 a 3, 3 a 7 y 7 a 9 en el eje horizontal." },
            ],
            result: { say: "Los intervalos de crecimiento van con la x." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fun2-leer-maximo",
            question: "¿Qué es un máximo?",
            steps: [
              { say: "Buscamos un punto donde la gráfica deja de subir y empieza a bajar." },
              { say: "Lo vemos como la cima de una montaña: en (3, 6)." },
            ],
            result: { say: "Máximo: donde pasa de crecer a decrecer." },
          },
          {
            id: "fun2-leer-minimo",
            question: "¿Y un mínimo?",
            steps: [
              { say: "Buscamos lo contrario: deja de bajar y empieza a subir." },
              { say: "Lo vemos como el fondo de un valle: en (7, 1)." },
            ],
            result: { say: "Mínimo: donde pasa de decrecer a crecer." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "fun2-leer-punto-alto",
            question: "¿El máximo es siempre el punto más alto?",
            steps: [
              { say: "Miramos la cima: es la más alta de su alrededor." },
              { say: "Vemos que más a la derecha la gráfica podría subir más todavía." },
            ],
            result: { say: "No siempre: es el más alto de su zona." },
          },
        ],
      },
    ],
  },

  /* 4 · Taxi: y = 1,2x + 3; 10 km → 15 €. */
  {
    id: "e2e-funciones-taxi",
    setId: "e2e-funciones",
    index: 7,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fun2-taxi-bajada",
            question: "¿Qué es lo que se cobra al subir?",
            steps: [
              { say: "Pagamos 3 € nada más subir, aunque no recorramos nada." },
              { say: "Luego sumamos 1,20 € por cada kilómetro." },
            ],
            result: { say: "Hay una parte fija, 3 €, y otra que depende de los km." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fun2-taxi-que-es-cada",
            question: "¿Por qué 3 es n y 1,2 es m?",
            steps: [
              { say: "Vemos que 3 se paga con 0 km: es la ordenada en el origen." },
              { say: "Vemos que 1,2 se suma por cada km: es la pendiente." },
            ],
            result: { say: "y = 1,2x + 3." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fun2-taxi-cuenta",
            question: "¿Cómo sale 15?",
            steps: [
              { say: "Multiplicamos los kilómetros por 1,2.", tex: String.raw`1{,}2 \cdot 10 = 12` },
              { say: "Sumamos la bajada de bandera.", tex: String.raw`12 + 3 = 15` },
            ],
            result: { say: "El viaje cuesta 15 €." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fun2-taxi-no-proporcional",
            question: "¿Cómo se ve que no es proporcional?",
            steps: [
              { say: "Calculamos 20 km.", tex: String.raw`1{,}2 \cdot 20 + 3 = 27` },
              { say: "Vemos que 27 no es el doble de 15, que sería 30." },
            ],
            result: { say: "Por los 3 € fijos, no es proporcional." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "fun2-taxi-origen",
            question: "¿Pasa la gráfica por el origen?",
            steps: [
              { say: "Sustituimos x = 0: nos da y = 3." },
            ],
            result: { say: "No: corta al eje vertical en 3." },
          },
        ],
      },
    ],
  },

  /* 5 · Recta por (−1, 4) y (2, −2): y = −2x + 2. */
  {
    id: "e2e-funciones-recta-dibujada",
    setId: "e2e-funciones",
    index: 8,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fun2-dib-sin-n",
            question: "¿Por qué no podemos leer n directamente?",
            steps: [
              { say: "Vemos que ninguno de los dos puntos tiene x = 0." },
              { say: "Así que no tenemos el corte con el eje vertical y lo calculamos." },
            ],
            result: { say: "Primero la pendiente y luego n." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fun2-dib-restas",
            question: "¿Cómo salen −6 y 3?",
            steps: [
              { say: "Restamos las y.", tex: String.raw`-2 - 4 = -6` },
              { say: "Restamos las x: restar −1 es sumar 1.", tex: String.raw`2 - (-1) = 2 + 1 = 3` },
            ],
            result: { say: "m = −6 : 3 = −2." },
          },
          {
            id: "fun2-dib-negativa",
            question: "¿Qué significa que la pendiente sea negativa?",
            steps: [
              { say: "Vemos que al ir a la derecha la recta baja." },
              { say: "Por cada paso a la derecha bajamos 2." },
            ],
            result: { say: "Pendiente negativa: la recta decrece." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fun2-dib-sustituir",
            question: "¿Cómo sale n = 2?",
            steps: [
              { say: "Sustituimos el punto (−1, 4) y m = −2.", tex: String.raw`4 = -2 \cdot (-1) + n` },
              { say: "Calculamos: menos por menos es más.", tex: String.raw`4 = 2 + n` },
              { say: "Restamos 2 a los dos lados.", tex: String.raw`n = 4 - 2 = 2` },
            ],
            result: { say: "n = 2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fun2-dib-comprobar",
            question: "¿Por qué comprobamos con el otro punto?",
            steps: [
              { say: "Usamos el primer punto para calcular n, así que con él seguro que cuadra." },
              { say: "Probamos el otro.", tex: String.raw`-2 \cdot 2 + 2 = -2` },
            ],
            result: { say: "Da −2, como el punto (2, −2): está bien." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "fun2-dib-otro-punto",
            question: "¿Saldría igual con el otro punto?",
            steps: [
              { say: "Sustituimos (2, −2).", tex: String.raw`-2 = -2 \cdot 2 + n = -4 + n` },
              { say: "Sumamos 4 a los dos lados.", tex: String.raw`n = 2` },
            ],
            result: { say: "Sí: n = 2 con cualquiera de los dos puntos." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-funciones-baja",
    setId: "e2e-funciones",
    index: 2,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fun2-baj-n",
            question: "¿Por qué la recta pasa por (0, 1)?",
            steps: [
              { say: "Sustituimos x = 0: el término con x se anula y nos queda y = 1." },
            ],
            result: { say: "El número suelto, n, es donde la recta corta al eje Y." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fun2-baj-tres",
            question: "¿Por qué x = 3 y no x = 1?",
            steps: [
              { say: "Probamos x = 1: nos sale y = −1/3, un punto difícil de dibujar." },
              { say: "Con x = 3 simplificamos el denominador y nos sale un número entero." },
            ],
            result: { say: "Elegimos valores de x que den puntos de la cuadrícula." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fun2-baj-pendiente",
            question: "¿Qué me dice el signo menos?",
            steps: [
              { say: "Leemos la pendiente: cuánto sube o baja y por cada paso a la derecha." },
              { say: "Con signo menos, vemos que cuando x aumenta, y disminuye." },
            ],
            result: { say: "Pendiente negativa: la recta es decreciente." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-funciones-margarita",
    setId: "e2e-funciones",
    index: 5,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fun2-mar-restar",
            question: "¿Por qué restamos para hace una hora?",
            steps: [
              { say: "Vamos hacia atrás en el tiempo: hace una hora estaba más cerca del pueblo." },
              { say: "Le quitamos los 2 km que ha andado en esa hora." },
            ],
            result: { say: "Hace una hora estaba a 2 km." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fun2-mar-pendiente",
            question: "¿Por qué la velocidad es la pendiente?",
            steps: [
              { say: "Vemos que por cada hora (x sube 1) la distancia sube 2." },
              { say: "Eso es justo lo que medimos con la pendiente." },
            ],
            result: { say: "Pendiente = 2 km por hora." },
          },
          {
            id: "fun2-mar-ordenada",
            question: "¿Y el 4?",
            steps: [
              { say: "Sustituimos x = 0, que es ahora: nos da y = 4." },
            ],
            result: { say: "Es la distancia en el momento en que empezamos a contar." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fun2-mar-negativo",
            question: "¿Un tiempo negativo tiene sentido?",
            steps: [
              { say: "Tomamos ahora como x = 0: lo que pasó antes queda a la izquierda, con x negativo." },
            ],
            result: { say: "x = −1 significa hace una hora." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-funciones-bebe",
    setId: "e2e-funciones",
    index: 6,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fun2-beb-creciente",
            question: "¿Qué significa creciente?",
            steps: [
              { say: "Miramos la gráfica de izquierda a derecha: si al avanzar en x el valor de y sube, la función crece." },
            ],
            result: { say: "Aquí, a más meses, más estatura: creciente." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fun2-beb-tramos",
            question: "¿Por qué restamos medidas seguidas?",
            steps: [
              { say: "Restamos la estatura de un mes a la de tres meses después: 64 − 54 = 10." },
              { say: "Así vemos cuánto ha crecido en cada tramo." },
            ],
            result: { say: "Lo que crece en cada tramo nos dice si la gráfica sube rápido o despacio." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fun2-beb-recta",
            question: "¿Por qué no es una recta?",
            steps: [
              { say: "Comprobamos que en una recta los tramos iguales suben lo mismo." },
              { say: "Aquí vemos que sube 10, luego 7, luego 4 y 5: no es constante." },
            ],
            result: { say: "Los puntos no están alineados: la gráfica es una curva." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-funciones-dos-puntos",
    setId: "e2e-funciones",
    index: 9,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fun2-dos-orden",
            question: "¿Importa el orden al restar?",
            steps: [
              { say: "Restamos en el mismo orden arriba y abajo: B menos A en los dos." },
              { say: "Si hacemos A menos B en los dos, nos da 6 / −3 = −2, lo mismo." },
            ],
            result: { say: "Lo que importa es usar el mismo orden arriba y abajo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fun2-dos-sustituir",
            question: "¿Por qué sustituimos el punto?",
            steps: [
              { say: "Sabemos que A está en la recta: sus coordenadas cumplen la ecuación." },
              { say: "Ponemos x = 1, y = 2 y nos queda una ecuación con n." },
            ],
            result: { say: "La única incógnita que queda es n." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fun2-dos-comprobar",
            question: "¿Por qué comprobamos con B?",
            steps: [
              { say: "Usamos A para calcular n; B no lo hemos usado todavía." },
              { say: "Si B cumple la ecuación, sabemos que no nos hemos equivocado." },
            ],
            result: { say: "Los dos puntos están en y = −2x + 4." },
          },
        ],
      },
    ],
  },
];
