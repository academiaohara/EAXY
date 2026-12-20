import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º de ESO: dudas de alumno de cada ejercicio del cuaderno `e1e-graficas`
 * (`src/components/lesson/notebook/ejercicios/eso1/GraficasEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1E_GRAFICAS: ExerciseDoubts[] = [
  /* 0 · Leer coordenadas: A(3, 2), B(−2, 4), C(−3, −1). */
  {
    id: "e1e-graficas-leer-coordenadas",
    setId: "e1e-graficas",
    index: 0,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "gra1-leer-que-son",
            question: "¿Qué son las coordenadas?",
            steps: [
              { say: "Usamos dos números para decir dónde está un punto." },
              { say: "El primero nos dice cuánto vamos en horizontal y el segundo, en vertical." },
            ],
            result: { say: "Son como la dirección del punto en la cuadrícula." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "gra1-leer-orden",
            question: "¿Por qué primero el horizontal?",
            steps: [
              { say: "Seguimos un acuerdo: siempre primero x, la horizontal, y después y, la vertical." },
              { say: "Vemos que si los cambiamos, el punto (2, 3) cae en otro sitio." },
            ],
            result: { say: "El orden importa: (3, 2) no es lo mismo que (2, 3)." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "gra1-leer-negativo",
            question: "¿Por qué a la izquierda es negativo?",
            steps: [
              { say: "Ponemos el 0 en el origen, como en la recta numérica." },
              { say: "Contamos a la derecha en positivo y a la izquierda en negativo." },
            ],
            result: { say: "2 a la izquierda es −2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "gra1-leer-abajo",
            question: "¿Por qué abajo también es negativo?",
            steps: [
              { say: "Vemos que el eje vertical funciona igual que un termómetro." },
              { say: "Contamos hacia arriba en positivo y hacia abajo en negativo." },
            ],
            result: { say: "C está 3 a la izquierda y 1 abajo: C(−3, −1)." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "gra1-leer-origen",
            question: "¿Qué coordenadas tiene el origen?",
            steps: [
              { say: "Nos quedamos en el cruce de los ejes sin movernos." },
            ],
            result: { say: "El origen es (0, 0)." },
          },
        ],
      },
    ],
  },

  /* 1 · Dibujar P(4, −2): cuarto cuadrante. */
  {
    id: "e1e-graficas-dibujar-punto",
    setId: "e1e-graficas",
    index: 1,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "gra1-dib-cual-es-cual",
            question: "¿Cuál de los dos números es el horizontal?",
            steps: [
              { say: "Leemos el primero: 4, que es el horizontal." },
              { say: "Leemos el segundo: −2, que es el vertical." },
            ],
            result: { say: "P(4, −2): 4 en horizontal y −2 en vertical." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "gra1-dib-derecha",
            question: "¿Por qué a la derecha?",
            steps: [
              { say: "Vemos que 4 es positivo." },
              { say: "Nos movemos a la derecha cuando la x es positiva." },
            ],
            result: { say: "4 a la derecha." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "gra1-dib-bajar",
            question: "¿Por qué bajamos?",
            steps: [
              { say: "Vemos que −2 lleva signo menos." },
              { say: "Bajamos cuando la y es negativa." },
            ],
            result: { say: "2 hacia abajo." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "gra1-dib-cuadrantes",
            question: "¿Qué es el cuarto cuadrante?",
            steps: [
              { say: "Vemos que los ejes parten el plano en cuatro trozos." },
              { say: "Los numeramos empezando arriba a la derecha y girando hacia la izquierda." },
            ],
            result: { say: "El cuarto es el de abajo a la derecha: x positiva, y negativa." },
          },
        ],
      },
    ],
  },

  /* 2 · La vela: 20 cm, 2 cm por hora → se apaga a las 10 h. */
  {
    id: "e1e-graficas-vela",
    setId: "e1e-graficas",
    index: 3,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "gra1-vela-que-piden",
            question: "¿Qué hay que relacionar?",
            steps: [
              { say: "Relacionamos el tiempo que pasa con lo que mide la vela." },
              { say: "Vemos que cuanto más tiempo, más corta está." },
            ],
            result: { say: "Tiempo en horas y altura en cm." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "gra1-vela-tabla",
            question: "¿Cómo se rellena la tabla?",
            steps: [
              { say: "Empezamos con 0 horas y 20 cm." },
              { say: "Restamos 2 cada hora: 18, 16, 14…" },
            ],
            result: { say: "Cada hora que pasa, la vela mide 2 cm menos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "gra1-vela-ejes",
            question: "¿Qué va en cada eje?",
            steps: [
              { say: "Ponemos el tiempo en el eje horizontal." },
              { say: "Ponemos la altura de la vela en el vertical." },
            ],
            result: { say: "Cada fila de la tabla es un punto: (horas, cm)." },
          },
          {
            id: "gra1-vela-recta",
            question: "¿Por qué los puntos quedan en línea recta?",
            steps: [
              { say: "Vemos que cada hora baja siempre lo mismo: 2 cm." },
              { say: "Nos sale una bajada igual en cada paso." },
            ],
            result: { say: "Si baja siempre lo mismo, los puntos quedan alineados." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "gra1-vela-dividir",
            question: "¿Por qué dividimos 20 entre 2?",
            steps: [
              { say: "Buscamos cuántas veces caben 2 cm en los 20 cm de la vela." },
              { say: "Calculamos la división.", tex: String.raw`20 : 2 = 10` },
            ],
            result: { say: "Hacen falta 10 horas para gastarla entera." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "gra1-vela-en-grafica",
            question: "¿Dónde se ve en la gráfica que se apaga?",
            steps: [
              { say: "Buscamos dónde la línea toca el eje horizontal." },
              { say: "Vemos que allí la altura es 0 cm, a las 10 h." },
            ],
            result: { say: "Se apaga donde la gráfica llega al suelo: 10 h." },
          },
        ],
      },
    ],
  },

  /* 3 · Temperatura del día: máximo 18 °C a las 12 h, mínimo 6 °C a las 6 h. */
  {
    id: "e1e-graficas-temperatura",
    setId: "e1e-graficas",
    index: 4,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "gra1-temp-leer",
            question: "¿Cómo se lee esta gráfica?",
            steps: [
              { say: "Miramos abajo la hora del día." },
              { say: "Miramos a la izquierda la temperatura que hacía a esa hora." },
            ],
            result: { say: "Cada punto de la línea dice: a tal hora, tantos grados." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "gra1-temp-maximo",
            question: "¿Cómo se ve cuándo hace más calor?",
            steps: [
              { say: "Buscamos el punto más alto de la línea." },
              { say: "Bajamos a leer la hora y vamos a la izquierda a leer los grados." },
            ],
            result: { say: "Más calor: 18 °C a las 12 h." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "gra1-temp-minimo",
            question: "¿Y el más frío?",
            steps: [
              { say: "Buscamos ahora el punto más bajo." },
              { say: "Leemos igual: hora abajo, grados a la izquierda." },
            ],
            result: { say: "Más frío: 6 °C a las 6 h." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "gra1-temp-sube",
            question: "¿Cómo sé si sube?",
            steps: [
              { say: "Leemos la gráfica de izquierda a derecha, como un texto." },
              { say: "Vemos que sube cuando la línea va hacia arriba." },
            ],
            result: { say: "Sube de las 6 h a las 12 h." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "gra1-temp-cuanto-sube",
            question: "¿Cuántos grados sube en total?",
            steps: [
              { say: "Restamos la temperatura más baja de la más alta.", tex: String.raw`18 - 6 = 12` },
            ],
            result: { say: "Sube 12 grados de las 6 h a las 12 h." },
          },
        ],
      },
    ],
  },

  /* 4 · Tabla de frecuencias de los hermanos: 3, 8, 3 y 1. */
  {
    id: "e1e-graficas-frecuencias",
    setId: "e1e-graficas",
    index: 7,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "gra1-frec-que-es",
            question: "¿Qué es la frecuencia?",
            steps: [
              { say: "Contamos cuántas veces sale cada respuesta." },
              { say: "Llamamos frecuencia a ese número de veces." },
            ],
            result: { say: "Frecuencia: cuántas veces se repite un valor." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "gra1-frec-contar",
            question: "¿Cómo cuento sin equivocarme?",
            steps: [
              { say: "Recorremos la lista una vez y hacemos una rayita en el valor que sale." },
              { say: "Contamos las rayitas de cada valor al final." },
            ],
            result: { say: "0: 3 veces; 1: 8; 2: 3; 3: 1." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "gra1-frec-comprobar",
            question: "¿Para qué sumamos las frecuencias?",
            steps: [
              { say: "Sumamos todas.", tex: String.raw`3 + 8 + 3 + 1 = 15` },
              { say: "Vemos que da 15, los alumnos que preguntamos." },
            ],
            result: { say: "Si no diera 15, nos habríamos dejado alguno o contado dos veces." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "gra1-frec-barras",
            question: "¿Qué va en cada eje del diagrama?",
            steps: [
              { say: "Ponemos abajo los valores: 0, 1, 2 y 3 hermanos." },
              { say: "Subimos cada barra hasta su frecuencia." },
            ],
            result: { say: "La barra del 1 llega a 8: es la más alta." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "gra1-frec-para-que",
            question: "¿Para qué sirve el diagrama si ya tengo la tabla?",
            steps: [
              { say: "Vemos de un vistazo qué valor sale más y cuál menos." },
            ],
            result: { say: "Dice lo mismo que la tabla, pero se ve más rápido." },
          },
        ],
      },
    ],
  },

  /* 5 · Media 17/15 ≈ 1,13 y moda 1. */
  {
    id: "e1e-graficas-media-moda",
    setId: "e1e-graficas",
    index: 8,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "gra1-media-que-es",
            question: "¿Qué es la media?",
            steps: [
              { say: "Juntamos todos los hermanos de todos los alumnos." },
              { say: "Los repartimos a partes iguales entre los 15 alumnos." },
            ],
            result: { say: "La media es lo que le tocaría a cada uno si se repartiera igual." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "gra1-media-multiplicar",
            question: "¿Por qué multiplicamos cada valor por su frecuencia?",
            steps: [
              { say: "Vemos que 8 alumnos tienen 1 hermano: suman 8 hermanos." },
              { say: "Multiplicamos para no sumar el 1 ocho veces.", tex: String.raw`0 + 8 + 6 + 3 = 17` },
            ],
            result: { say: "En total hay 17 hermanos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "gra1-media-entre-15",
            question: "¿Por qué dividimos entre 15 y no entre 4?",
            steps: [
              { say: "Contamos los datos: son 15 alumnos, no 4 valores." },
              { say: "Repartimos los 17 hermanos entre los 15.", tex: String.raw`17 : 15 \approx 1{,}13` },
            ],
            result: { say: "Se divide entre el número de datos: 15." },
          },
          {
            id: "gra1-media-decimal",
            question: "¿Cómo puede haber 1,13 hermanos?",
            steps: [
              { say: "Vemos que nadie tiene 1,13 hermanos: es un reparto imaginario." },
              { say: "Nos sirve para resumir todos los datos en un número." },
            ],
            result: { say: "La media puede tener decimales aunque los datos no los tengan." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "gra1-moda-que-es",
            question: "¿Qué es la moda?",
            steps: [
              { say: "Buscamos el valor que más se repite." },
              { say: "Miramos la tabla: el 1 sale 8 veces." },
            ],
            result: { say: "La moda es 1 hermano." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "gra1-moda-8",
            question: "¿La moda no es 8?",
            steps: [
              { say: "Vemos que 8 es cuántas veces sale el valor, su frecuencia." },
              { say: "Nos piden el valor que se repite, no las veces." },
            ],
            result: { say: "La moda es el valor, 1, no su frecuencia, 8." },
          },
        ],
      },
    ],
  },
  /* 2 · Los cuadrantes. */
  {
    id: "e1e-graficas-cuadrantes",
    setId: "e1e-graficas",
    index: 2,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "gra1b-cuadrantes-1",
            question: "¿Qué número va primero?",
            steps: [{ say: "Movemos primero en horizontal con la primera coordenada y después en vertical con la segunda." }],
            result: { say: "P en el primer cuadrante." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "gra1b-cuadrantes-2",
            question: "¿Qué significa negativo?",
            steps: [{ say: "Movemos a la izquierda si la primera es negativa." }],
            result: { say: "Q en el segundo." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "gra1b-cuadrantes-3",
            question: "¿Y si las dos son negativas?",
            steps: [{ say: "Vamos a la izquierda y hacia abajo." }],
            result: { say: "R en el tercero." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "gra1b-cuadrantes-4",
            question: "¿Cómo se numeran?",
            steps: [{ say: "Contamos los cuadrantes empezando arriba a la derecha y girando al revés que las agujas del reloj." }],
            result: { say: "S en el cuarto." },
          },
        ],
      },
    ],
  },
  /* 5 · El taxi. */
  {
    id: "e1e-graficas-taxi",
    setId: "e1e-graficas",
    index: 5,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "gra1b-taxi-1",
            question: "¿Por qué 3 € con 0 km?",
            steps: [{ say: "Pagamos la bajada de bandera solo por subir al taxi." }],
            result: { say: "Empieza en 3 €." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "gra1b-taxi-2",
            question: "¿Por qué en línea recta?",
            steps: [{ say: "Comprobamos que cada kilómetro suma siempre lo mismo, 2 €." }],
            result: { say: "Puntos alineados." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "gra1b-taxi-3",
            question: "¿Cómo sale 11?",
            steps: [{ say: "Sumamos la bajada y cuatro kilómetros: 3 + 8." }],
            result: { say: "11 €." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "gra1b-taxi-4",
            question: "¿Por qué restamos 3?",
            steps: [{ say: "Quitamos primero la bajada, que se paga siempre, y repartimos lo que queda." }],
            result: { say: "3 km." },
          },
        ],
      },
    ],
  },
  /* 6 · Paseo en bici. */
  {
    id: "e1e-graficas-bici",
    setId: "e1e-graficas",
    index: 6,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "gra1b-bici-1",
            question: "¿Qué mide la altura?",
            steps: [{ say: "Leemos el eje vertical: es la distancia a casa." }],
            result: { say: "20 km." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "gra1b-bici-2",
            question: "¿Por qué horizontal es parada?",
            steps: [{ say: "Comprobamos que pasa el tiempo pero la distancia no cambia." }],
            result: { say: "1 hora." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "gra1b-bici-3",
            question: "¿Por qué baja la gráfica?",
            steps: [{ say: "Vemos que la distancia a casa disminuye: está volviendo." }],
            result: { say: "2 horas." },
          },
        ],
      },
    ],
  },
  /* 9 · Notas del examen. */
  {
    id: "e1e-graficas-notas",
    setId: "e1e-graficas",
    index: 9,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "gra1b-notas-1",
            question: "¿Para qué ordenar?",
            steps: [{ say: "Ordenamos para encontrar los del medio y ver qué se repite." }],
            result: { say: "Del 4 al 9." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "gra1b-notas-2",
            question: "¿Por qué entre 10?",
            steps: [{ say: "Repartimos el total de puntos entre los 10 alumnos." }],
            result: { say: "6,3." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "gra1b-notas-3",
            question: "¿Qué es la moda?",
            steps: [{ say: "Buscamos el dato que más se repite." }],
            result: { say: "El 6, tres veces." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "gra1b-notas-4",
            question: "¿Por qué dos centrales?",
            steps: [{ say: "Contamos 10 datos: no hay uno en medio, sino dos, el quinto y el sexto." }],
            result: { say: "Mediana 6." },
          },
        ],
      },
    ],
  },
  /* 10 · El cuarto vértice. */
  {
    id: "e1e-graficas-rectangulo",
    setId: "e1e-graficas",
    index: 10,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "gra1b-rectangulo-1",
            question: "¿Cómo los marco?",
            steps: [{ say: "Contamos desde el origen: primero en horizontal y después en vertical." }],
            result: { say: "A, B y C en el plano." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "gra1b-rectangulo-2",
            question: "¿Por qué −3 y −1?",
            steps: [{ say: "Copiamos la x de A y la y de C, porque los lados son horizontales y verticales." }],
            result: { say: "D(−3, −1)." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "gra1b-rectangulo-3",
            question: "¿Por qué restar −3?",
            steps: [{ say: "Contamos los cuadraditos de −3 a 3: tres hasta el 0 y tres más." }],
            result: { say: "Base 6 y altura 3." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "gra1b-rectangulo-4",
            question: "¿Por qué multiplicar?",
            steps: [{ say: "Contamos 3 filas de 6 cuadraditos." }],
            result: { say: "18 cuadraditos." },
          },
        ],
      },
    ],
  },
];
