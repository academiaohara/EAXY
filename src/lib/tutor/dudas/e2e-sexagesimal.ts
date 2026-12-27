import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º ESO: dudas de alumno de cada ejercicio del cuaderno `e2e-sexagesimal`
 * (`src/components/lesson/notebook/ejercicios/eso2/SexagesimalEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2E_SEXAGESIMAL: ExerciseDoubts[] = [
  // 1 · 3,4762 ≈ 3,48.
  {
    id: "e2e-sexagesimal-redondear",
    setId: "e2e-sexagesimal",
    index: 0,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sex2-red-centesimas",
            question: "¿Cuál es la cifra de las centésimas?",
            steps: [
              { say: "Contamos tras la coma: el 4 son décimas y el 7 son centésimas." },
              { say: "Miramos la siguiente, el 6, que decide." },
            ],
            result: { say: "Redondeamos el 7 mirando el 6." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sex2-red-subir",
            question: "¿Por qué el 7 pasa a 8?",
            steps: [
              { say: "Vemos que el 6 es 5 o más: estamos más cerca de 3,48 que de 3,47." },
            ],
            result: { say: "Subimos la última cifra que nos quedamos." },
          },
          {
            id: "sex2-red-2",
            question: "¿Y el 2 del final no cuenta?",
            steps: [
              { say: "Miramos solo la primera cifra que quitamos; las de detrás no cambian nada." },
            ],
            result: { say: "Solo decide la cifra justo detrás." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sex2-red-simbolo",
            question: "¿Qué significa el símbolo ≈?",
            steps: [
              { say: "Lo leemos «aproximadamente igual»: el número no es exacto." },
            ],
            result: { say: "Lo usamos siempre que redondeamos." },
          },
        ],
      },
    ],
  },

  // 2 · 2,35 · 1,4 = 3,29.
  {
    id: "e2e-sexagesimal-multiplicar",
    setId: "e2e-sexagesimal",
    index: 1,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sex2-mul-cuenta",
            question: "¿Cómo sale 3 290?",
            steps: [
              { say: "Partimos 14 en 10 y 4.", tex: String.raw`235 \cdot 10 = 2\,350 \qquad 235 \cdot 4 = 940` },
              { say: "Sumamos.", tex: String.raw`2\,350 + 940 = 3\,290` },
            ],
            result: { say: "235 · 14 = 3 290." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sex2-mul-contar",
            question: "¿Por qué se suman los decimales?",
            steps: [
              { say: "Vemos que 2,35 son 235 centésimas y 1,4 son 14 décimas." },
              { say: "Multiplicamos centésimas por décimas y nos salen milésimas: 3 cifras." },
            ],
            result: { say: "2 decimales + 1 decimal = 3 decimales." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sex2-mul-cero",
            question: "¿Por qué se puede quitar el cero?",
            steps: [
              { say: "Vemos que 3,290 y 3,29 son iguales: el cero final no aporta nada." },
            ],
            result: { say: "Los ceros al final de los decimales se pueden quitar." },
          },
        ],
      },
    ],
  },

  // 3 · 7,8 : 0,26 = 30.
  {
    id: "e2e-sexagesimal-dividir",
    setId: "e2e-sexagesimal",
    index: 3,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sex2-div-por-que-100",
            question: "¿Por qué por 100 y no por 10?",
            steps: [
              { say: "Contamos los decimales del divisor: dos." },
              { say: "Multiplicamos por 10 y nos queda 2,6, que aún tiene coma." },
            ],
            result: { say: "Con dos decimales hace falta 100." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sex2-div-780",
            question: "¿Por qué 7,8 pasa a 780?",
            steps: [
              { say: "Multiplicamos por 100: movemos la coma dos lugares a la derecha." },
              { say: "Nos falta una cifra, así que añadimos un cero." },
            ],
            result: { say: "7,8 · 100 = 780." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sex2-div-30",
            question: "¿Cómo se ve que da 30?",
            steps: [
              { say: "Usamos que 26 · 3 = 78." },
              { say: "Añadimos un cero a los dos lados.", tex: String.raw`26 \cdot 30 = 780` },
            ],
            result: { say: "780 : 26 = 30." },
          },
        ],
      },
    ],
  },

  // 4 · 2 h 15 min 30 s = 8 130 s.
  {
    id: "e2e-sexagesimal-segundos",
    setId: "e2e-sexagesimal",
    index: 4,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sex2-seg-3600",
            question: "¿Por qué una hora son 3 600 segundos?",
            steps: [
              { say: "Contamos 60 minutos en una hora y 60 segundos en cada minuto." },
              { say: "Multiplicamos.", tex: String.raw`60 \cdot 60 = 3\,600` },
            ],
            result: { say: "Una hora tiene 3 600 segundos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sex2-seg-sexagesimal",
            question: "¿Por qué se usa 60 y no 100?",
            steps: [
              { say: "Medimos el tiempo y los ángulos en el sistema sexagesimal: cada unidad tiene 60 de la siguiente." },
              { say: "Lo heredamos de los babilonios, que contaban de 60 en 60." },
            ],
            result: { say: "Horas, minutos y segundos van de 60 en 60." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sex2-seg-sumar",
            question: "¿Por qué sumamos al final?",
            steps: [
              { say: "Tenemos ya las tres partes en segundos: las juntamos." },
            ],
            result: { say: "7 200 + 900 + 30 = 8 130 segundos." },
          },
        ],
      },
    ],
  },

  // 5 · 35° 48′ 50″ + 24° 27′ 25″ = 60° 16′ 15″.
  {
    id: "e2e-sexagesimal-angulos",
    setId: "e2e-sexagesimal",
    index: 7,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "sex2-ang-simbolos",
            question: "¿Qué significan ′ y ″?",
            steps: [
              { say: "Leemos ′ como minutos y ″ como segundos de ángulo." },
              { say: "Usamos que un grado tiene 60 minutos y un minuto 60 segundos." },
            ],
            result: { say: "Grados, minutos y segundos, como en las horas." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "sex2-ang-columnas",
            question: "¿Por qué se suma cada unidad por separado?",
            steps: [
              { say: "Sumamos cosas del mismo tipo: grados con grados, minutos con minutos." },
              { say: "Calculamos.", tex: String.raw`35 + 24 = 59 \qquad 48 + 27 = 75 \qquad 50 + 25 = 75` },
            ],
            result: { say: "Como al sumar horas y minutos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sex2-ang-75",
            question: "¿Por qué no se pueden dejar 75 segundos?",
            steps: [
              { say: "Vemos que 75 pasa de 60: con 60 segundos formamos un minuto." },
              { say: "Nos sobran 15 segundos.", tex: String.raw`75 - 60 = 15` },
            ],
            result: { say: "75″ = 1′ 15″." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sex2-ang-76",
            question: "¿Por qué ahora son 76 minutos?",
            steps: [
              { say: "Sumamos a los 75 minutos el que nos llevamos de los segundos." },
              { say: "Con 60 minutos formamos un grado y nos sobran 16." },
            ],
            result: { say: "76′ = 1° 16′." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sex2-ang-60",
            question: "¿Por qué 60 grados?",
            steps: [
              { say: "Sumamos a los 59° el grado que nos llevamos." },
            ],
            result: { say: "60° 16′ 15″." },
          },
        ],
      },
    ],
  },

  // 6 · 25,36° = 25° 21′ 36″.
  {
    id: "e2e-sexagesimal-decimal",
    setId: "e2e-sexagesimal",
    index: 8,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sex2-dec-no-36",
            question: "¿25,36° no son 25° 36′?",
            steps: [
              { say: "Vemos que 0,36 es una parte de grado en base 10, no en base 60." },
              { say: "Lo pasamos a minutos multiplicando por 60." },
            ],
            result: { say: "No: hay que convertir la parte decimal." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sex2-dec-60",
            question: "¿Por qué multiplicamos por 60?",
            steps: [
              { say: "Usamos que un grado tiene 60 minutos: 0,36 de grado son 0,36 veces 60 minutos." },
              { say: "Calculamos.", tex: String.raw`0{,}36 \cdot 60 = 21{,}6` },
            ],
            result: { say: "0,36° = 21,6′." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sex2-dec-seg",
            question: "¿Por qué ahora usamos el 0,6?",
            steps: [
              { say: "Nos quedamos con 21 minutos enteros y nos sobra 0,6 de minuto." },
              { say: "Lo pasamos a segundos.", tex: String.raw`0{,}6 \cdot 60 = 36` },
            ],
            result: { say: "0,6′ = 36″." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sex2-dec-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Pasamos todo a grados.", tex: String.raw`21 : 60 = 0{,}35 \qquad 36 : 3\,600 = 0{,}01` },
              { say: "Sumamos.", tex: String.raw`25 + 0{,}35 + 0{,}01 = 25{,}36` },
            ],
            result: { say: "Sale 25,36°: está bien." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-sexagesimal-salmon",
    setId: "e2e-sexagesimal",
    index: 2,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sex2-sal-multiplicar",
            question: "¿Por qué se multiplica?",
            steps: [
              { say: "Pensamos en un caso fácil: 2 kg costarían 2 veces 9,75 €." },
              { say: "Con 1,083 kg hacemos lo mismo: multiplicamos el peso por el precio del kilo." },
            ],
            result: { say: "Precio total = kilos por euros cada kilo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sex2-sal-sin-comas",
            question: "¿Puedo quitar las comas sin más?",
            steps: [
              { say: "Quitamos las comas para multiplicar cómodo, y apuntamos cuántas cifras decimales había." },
              { say: "Las volvemos a poner al final." },
            ],
            result: { say: "Sí, siempre que luego coloquemos bien la coma." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sex2-sal-coma",
            question: "¿Por qué cinco cifras decimales?",
            steps: [
              { say: "Contamos: 1,083 tiene tres cifras detrás de la coma y 9,75 tiene dos." },
              { say: "Sumamos: 3 + 2 = 5 cifras decimales en el resultado." },
            ],
            result: { say: "El producto lleva tantos decimales como los dos factores juntos." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sex2-sal-redondeo",
            question: "¿Por qué 10,56 y no 10,55?",
            steps: [
              { say: "Nos quedamos con dos decimales, los céntimos: 10,55|925." },
              { say: "Miramos la primera cifra que quitamos: es un 9, mayor o igual que 5." },
              { say: "Subimos una unidad la última cifra que dejamos: 10,56." },
            ],
            result: { say: "Redondeamos hacia arriba porque la cifra siguiente es un 9." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-sexagesimal-dosis",
    setId: "e2e-sexagesimal",
    index: 5,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sex2-dos-gramos",
            question: "¿Por qué pasamos a gramos al principio?",
            steps: [
              { say: "Nos piden la respuesta en gramos." },
              { say: "Si dividimos en kilos, nos sale 0,00056 kg y luego tenemos que pasarlo a gramos igualmente." },
            ],
            result: { say: "Cambiamos antes para trabajar con números más cómodos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sex2-dos-dividir",
            question: "¿Por qué dividimos 1 960 entre 3 500 y no al revés?",
            steps: [
              { say: "Repartimos la cantidad total entre el número de partes." },
              { say: "El total son los gramos; las partes, las dosis." },
            ],
            result: { say: "Gramos totales entre número de dosis." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sex2-dos-cociente",
            question: "¿Cómo se hace la división?",
            steps: [
              { say: "Simplificamos quitando un cero a cada número.", tex: String.raw`196 : 350` },
              { say: "Añadimos un cero y la coma: 1 960 entre 350 da 5 y sobran 210." },
              { say: "Bajamos otro cero: 2 100 entre 350 da 6 justo.", tex: String.raw`0{,}56` },
            ],
            result: { say: "La división es exacta: 0,56 g." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-sexagesimal-autobus",
    setId: "e2e-sexagesimal",
    index: 6,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sex2-bus-no-112",
            question: "¿Por qué no vale 1,12 horas?",
            steps: [
              { say: "Recordamos que una hora tiene 60 minutos, no 100." },
              { say: "Calculamos 12 minutos en horas: 12 : 60 = 0,2. Son 1,2 horas, no 1,12." },
            ],
            result: { say: "Los minutos no son décimas de hora: pasamos todo a minutos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sex2-bus-misma",
            question: "¿Hace falta pasar también las 12 horas?",
            steps: [
              { say: "Dividimos dos tiempos: tienen que estar en la misma unidad." },
            ],
            result: { say: "Sí: minutos entre minutos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sex2-bus-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Multiplicamos 10 vueltas por 1 h 12 min: 10 h y 120 min." },
              { say: "Pasamos 120 min a horas: 2 h. En total, 12 h." },
            ],
            result: { say: "Cuadra: 10 vueltas llenan las 12 horas." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-sexagesimal-camion",
    setId: "e2e-sexagesimal",
    index: 9,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sex2-cam-dividir",
            question: "¿Por qué dividimos 300 entre 90?",
            steps: [
              { say: "Contamos cuántas veces caben 90 km en 300 km: una por cada hora." },
              { say: "Caben 3 veces enteras: 270 km, y nos sobran 30 km." },
            ],
            result: { say: "Tiempo = distancia entre velocidad." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sex2-cam-tercio",
            question: "¿De dónde sale un tercio?",
            steps: [
              { say: "Comparamos los 30 km que faltan con los 90 km de una hora.", tex: String.raw`\frac{30}{90} = \frac{1}{3}` },
            ],
            result: { say: "Le falta la tercera parte de una hora." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sex2-cam-minutos",
            question: "¿Por qué multiplicamos por 60?",
            steps: [
              { say: "Una hora tiene 60 minutos; la tercera parte de 60 la calculamos dividiendo entre 3.", tex: String.raw`60 : 3 = 20` },
            ],
            result: { say: "Un tercio de hora son 20 minutos." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sex2-cam-error",
            question: "¿Por qué 3,33 horas no son 3 h 33 min?",
            steps: [
              { say: "Leemos 0,33 como 33 centésimas de hora, no como 33 minutos." },
              { say: "Multiplicamos por 60 para pasarlo a minutos.", tex: String.raw`0{,}333\ldots \cdot 60 = 20` },
            ],
            result: { say: "La parte decimal de las horas se multiplica por 60." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-sexagesimal-fiesta",
    setId: "e2e-sexagesimal",
    index: 10,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sex2-fie-por-partes",
            question: "¿Por qué no lo sumamos todo de golpe?",
            steps: [
              { say: "Calculamos primero lo que cuesta cada cosa: unas van por unidades y otras por kilos." },
              { say: "Cuando tenemos todos los precios, los sumamos." },
            ],
            result: { say: "Primero cada producto, después la suma." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sex2-fie-jamon",
            question: "¿Cómo sale 31,08?",
            steps: [
              { say: "Multiplicamos sin comas.", tex: String.raw`112 \cdot 2\,775 = 310\,800` },
              { say: "Ponemos cuatro decimales, dos de cada factor: 31,0800." },
            ],
            result: { say: "El jamón cuesta 31,08 €." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sex2-fie-gramos",
            question: "¿Por qué 350 g son 0,35 kg?",
            steps: [
              { say: "Dividimos entre 1 000 para pasar de gramos a kilos: movemos la coma tres lugares." },
            ],
            result: { say: "350 g = 0,35 kg." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sex2-fie-suma",
            question: "¿Cómo sumo tantos decimales sin liarme?",
            steps: [
              { say: "Colocamos los números en columna, con las comas una debajo de otra." },
              { say: "Sumamos de derecha a izquierda, como siempre." },
            ],
            result: { say: "Con las comas alineadas sale 53,23 €." },
          },
        ],
      },
      {
        at: 5,
        doubts: [
          {
            id: "sex2-fie-redondeo",
            question: "¿Y si cada uno pone 4,09 € falta dinero?",
            steps: [
              { say: "Multiplicamos: 13 · 4,09 = 53,17 €; nos faltan 6 céntimos." },
              { say: "Si ponen 4,10 € cada uno, juntamos 53,30 € y sobran 7 céntimos." },
            ],
            result: { say: "En la práctica ponen 4,10 € cada uno." },
          },
        ],
      },
    ],
  },
];
