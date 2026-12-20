import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º ESO: dudas de alumno de cada ejercicio del cuaderno `e2e-fracciones`
 * (`src/components/lesson/notebook/ejercicios/eso2/FraccionesEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2E_FRACCIONES: ExerciseDoubts[] = [
  /* 0 · 6/15 y 14/35 equivalentes → 2/5. */
  {
    id: "e2e-fracciones-equivalentes",
    setId: "e2e-fracciones",
    index: 0,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fr2-eq-que-es",
            question: "¿Qué son fracciones equivalentes?",
            steps: [{ say: "Decimos equivalentes a las fracciones que valen lo mismo aunque tengan números distintos.", tex: String.raw`\frac{1}{2} = \frac{2}{4}` }],
            result: { say: "Representan la misma cantidad." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fr2-eq-cruz",
            question: "¿Qué es multiplicar en cruz?",
            steps: [
              { say: "Multiplicamos el numerador de una por el denominador de la otra.", tex: String.raw`6 \cdot 35 \qquad 15 \cdot 14` },
              { say: "Calculamos los dos productos.", tex: String.raw`210 \qquad 210` },
            ],
            result: { say: "Si salen iguales, las fracciones son equivalentes." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fr2-eq-simplificar",
            question: "¿Cómo se simplifica 14/35?",
            steps: [
              { say: "Buscamos un número que divida a 14 y a 35: el 7." },
              { say: "Dividimos los dos.", tex: String.raw`\frac{14 : 7}{35 : 7} = \frac{2}{5}` },
            ],
            result: { say: "6/15 entre 3 también da 2/5." },
          },
          {
            id: "fr2-eq-irreducible",
            question: "¿Qué es la irreducible?",
            steps: [{ say: "Llamamos irreducible a la fracción que ya no podemos simplificar más." }],
            result: { say: "2/5 no se puede dividir más: es irreducible." },
          },
        ],
      },
    ],
  },

  /* 1 · 3/4 + 5/6 − 1/3 = 5/4. */
  {
    id: "e2e-fracciones-suma-resta",
    setId: "e2e-fracciones",
    index: 1,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fr2-sr-mcm",
            question: "¿Cómo sale el m.c.m. 12?",
            steps: [
              { say: "Buscamos el número más pequeño que sea múltiplo de 4, 6 y 3." },
              { say: "Probamos 12.", tex: String.raw`12 = 4 \cdot 3 = 6 \cdot 2 = 3 \cdot 4` },
            ],
            result: { say: "El m.c.m. es 12." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fr2-sr-pasar",
            question: "¿Cómo se pasa a doceavos?",
            steps: [
              { say: "Dividimos 12 entre cada denominador y multiplicamos el numerador por lo que sale.", tex: String.raw`12 : 4 = 3 \to 3 \cdot 3 = 9` },
              { say: "Hacemos lo mismo con las otras.", tex: String.raw`12 : 6 = 2 \to 5 \cdot 2 = 10 \qquad 12 : 3 = 4 \to 1 \cdot 4 = 4` },
            ],
            result: { say: "9/12, 10/12 y 4/12." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fr2-sr-15",
            question: "¿De dónde sale 15?",
            steps: [{ say: "Operamos los numeradores.", tex: String.raw`9 + 10 - 4 = 15` }],
            result: { say: "15/12." },
          },
          {
            id: "fr2-sr-simplificar",
            question: "¿Por qué entre 3?",
            steps: [{ say: "Buscamos el mayor número que divide a 15 y a 12: el 3.", tex: String.raw`\frac{15 : 3}{12 : 3} = \frac{5}{4}` }],
            result: { say: "Queda 5/4." },
          },
          {
            id: "fr2-sr-mayor-1",
            question: "¿Puede salir mayor que 1?",
            steps: [{ say: "Vemos que 5/4 es una unidad entera y un cuarto: 4/4 + 1/4." }],
            result: { say: "Sí: la suma pasa de una unidad." },
          },
        ],
      },
    ],
  },

  /* 2 · (2/3 · 9/4) : 3/5 = 5/2. */
  {
    id: "e2e-fracciones-mult-div",
    setId: "e2e-fracciones",
    index: 4,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fr2-md-18-12",
            question: "¿Cómo sale 18/12 y luego 3/2?",
            steps: [
              { say: "Multiplicamos arriba y abajo.", tex: String.raw`\frac{2 \cdot 9}{3 \cdot 4} = \frac{18}{12}` },
              { say: "Simplificamos entre 6.", tex: String.raw`\frac{18 : 6}{12 : 6} = \frac{3}{2}` },
            ],
            result: { say: "El paréntesis vale 3/2." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fr2-md-cruz",
            question: "¿Qué es dividir en cruz?",
            steps: [
              { say: "Multiplicamos el numerador de la primera por el denominador de la segunda: va arriba.", tex: String.raw`3 \cdot 5 = 15` },
              { say: "Multiplicamos el denominador de la primera por el numerador de la segunda: va abajo.", tex: String.raw`2 \cdot 3 = 6` },
            ],
            result: { say: "Es lo mismo que multiplicar por la inversa." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fr2-md-5-2",
            question: "¿Cómo sale 5/2?",
            steps: [{ say: "Dividimos 15 y 6 entre 3.", tex: String.raw`\frac{15 : 3}{6 : 3} = \frac{5}{2}` }],
            result: { say: "5/2, que es 2,5." },
          },
        ],
      },
    ],
  },

  /* 3 · 1/2 + 2/3 · (1 − 1/4) = 1. */
  {
    id: "e2e-fracciones-combinadas",
    setId: "e2e-fracciones",
    index: 5,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fr2-com-orden",
            question: "¿Por qué el paréntesis primero?",
            steps: [{ say: "Seguimos el orden: paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas." }],
            result: { say: "Siempre se empieza por los paréntesis." },
          },
          {
            id: "fr2-com-uno",
            question: "¿Por qué 1 es 4/4?",
            steps: [{ say: "Escribimos la unidad entera en cuartos para restar.", tex: String.raw`1 = \frac{4}{4}` }],
            result: { say: "4/4 − 1/4 = 3/4." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fr2-com-espera",
            question: "¿Por qué la suma espera?",
            steps: [
              { say: "Multiplicamos antes que sumamos." },
              { say: "Si sumáramos primero, nos saldría otra cosa.", tex: String.raw`\left(\frac{1}{2} + \frac{2}{3}\right) \cdot \frac{3}{4} = \frac{7}{8}` },
            ],
            result: { say: "La multiplicación va antes que la suma." },
          },
          {
            id: "fr2-com-6-12",
            question: "¿Cómo sale 1/2?",
            steps: [{ say: "Multiplicamos y simplificamos entre 6.", tex: String.raw`\frac{2 \cdot 3}{3 \cdot 4} = \frac{6}{12} = \frac{1}{2}` }],
            result: { say: "2/3 de 3/4 es 1/2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fr2-com-suma",
            question: "¿Por qué 1/2 + 1/2 es 1?",
            steps: [{ say: "Sumamos dos mitades: tenemos la unidad entera.", tex: String.raw`\frac{1 + 1}{2} = \frac{2}{2} = 1` }],
            result: { say: "Dos mitades hacen un entero." },
          },
        ],
      },
    ],
  },

  /* 4 · Depósito: 2/5, luego 1/3 de lo que queda; quedan 120 L → 300 L. */
  {
    id: "e2e-fracciones-deposito",
    setId: "e2e-fracciones",
    index: 8,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fr2-dep-3-5",
            question: "¿Por qué 1 − 2/5?",
            steps: [{ say: "Pensamos el depósito entero como 5/5 y le quitamos 2/5.", tex: String.raw`\frac{5}{5} - \frac{2}{5} = \frac{3}{5}` }],
            result: { say: "Tras el lunes quedan 3/5." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fr2-dep-de-lo-que-quedaba",
            question: "¿Por qué no se resta 1/3 directamente?",
            steps: [
              { say: "Leemos bien: el martes gasta 1/3 de lo que quedaba, no del depósito entero." },
              { say: "Calculamos la fracción de una fracción multiplicando.", tex: String.raw`\frac{1}{3} \cdot \frac{3}{5} = \frac{3}{15} = \frac{1}{5}` },
            ],
            result: { say: "Un tercio de lo que quedaba es un quinto del total." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fr2-dep-2-5",
            question: "¿Por qué se resta de 3/5?",
            steps: [{ say: "Restamos lo del martes a lo que quedaba tras el lunes.", tex: String.raw`\frac{3}{5} - \frac{1}{5} = \frac{2}{5}` }],
            result: { say: "Quedan 2/5 del depósito." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "fr2-dep-litros",
            question: "¿Cómo se pasa a litros?",
            steps: [
              { say: "Sabemos que 2/5 son 120 L: dividimos entre 2 para un quinto.", tex: String.raw`120 : 2 = 60` },
              { say: "Multiplicamos por 5 para el depósito entero.", tex: String.raw`60 \cdot 5 = 300` },
            ],
            result: { say: "El depósito tiene 300 L." },
          },
          {
            id: "fr2-dep-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos el lunes: 2/5 de 300 son 120 L, y quedan 180 L." },
              { say: "Calculamos el martes: 1/3 de 180 son 60 L.", tex: String.raw`180 - 60 = 120` },
            ],
            result: { say: "Quedan 120 L: es correcto." },
          },
        ],
      },
    ],
  },

  /* 5 · (2/3)² · (3/2)³ = 3/2. */
  {
    id: "e2e-fracciones-potencias",
    setId: "e2e-fracciones",
    index: 9,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fr2-pot-arriba-abajo",
            question: "¿Por qué la potencia va arriba y abajo?",
            steps: [
              { say: "Escribimos la potencia como multiplicación.", tex: String.raw`\left(\frac{2}{3}\right)^2 = \frac{2}{3} \cdot \frac{2}{3} = \frac{2 \cdot 2}{3 \cdot 3}` },
              { say: "Vemos que arriba se multiplica el 2 dos veces, y abajo el 3." },
            ],
            result: { say: "Elevamos el numerador y el denominador." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fr2-pot-sin-cuentas",
            question: "¿Por qué no hacemos las cuentas?",
            steps: [
              { say: "Si calculamos, nos sale 4 · 27 / (9 · 8) = 108/72, que luego hay que simplificar." },
              { say: "Dejándolo en potencias, vemos enseguida qué se tacha." },
            ],
            result: { say: "Con potencias es más fácil simplificar." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fr2-pot-restar",
            question: "¿Por qué se restan los exponentes?",
            steps: [
              { say: "Escribimos los 3: tres arriba y dos abajo.", tex: String.raw`\frac{3 \cdot 3 \cdot 3}{3 \cdot 3} = 3` },
              { say: "Tachamos dos de arriba con dos de abajo y nos queda uno." },
              { say: "Con los 2 pasa al revés: dos arriba y tres abajo, nos queda un 2 abajo." },
            ],
            result: { say: "Al dividir potencias de la misma base, restamos exponentes." },
          },
          {
            id: "fr2-pot-comprobar",
            question: "¿Cómo compruebo 3/2?",
            steps: [{ say: "Simplificamos 108/72 entre 36.", tex: String.raw`\frac{108 : 36}{72 : 36} = \frac{3}{2}` }],
            result: { say: "Sale lo mismo." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-fracciones-cerezas",
    setId: "e2e-fracciones",
    index: 2,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fra2-cer-cuarto",
            question: "¿Por qué dividimos entre 3?",
            steps: [
              { say: "Vemos que tres cuartos de kilo son 3 trozos de un cuarto." },
              { say: "Repartimos lo que hemos pagado entre esos 3 trozos." },
            ],
            result: { say: "Un cuarto de kilo cuesta 0,80 €." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fra2-cer-cuatro",
            question: "¿Por qué por 4?",
            steps: [
              { say: "Juntamos 4 cuartos para tener el kilo entero." },
            ],
            result: { say: "El kilo vale 4 veces lo que vale un cuarto." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fra2-cer-dividir",
            question: "¿Por qué se divide entre la fracción?",
            steps: [
              { say: "Buscamos el precio por kilo: dividimos el dinero entre los kilos, aunque sean una fracción." },
              { say: "Recordamos que dividir entre 3/4 es multiplicar por 4/3." },
            ],
            result: { say: "Precio del kilo = dinero entre kilos.", tex: String.raw`2{,}40 \cdot \frac{4}{3} = 3{,}20` },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-fracciones-tarros",
    setId: "e2e-fracciones",
    index: 3,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fra2-tar-ocho",
            question: "¿De dónde sale 8/4?",
            steps: [
              { say: "Partimos cada kilo en 4 cuartos: dos kilos son 8 cuartos." },
              { say: "Sumamos el cuarto que sobra: 9 cuartos." },
            ],
            result: { say: "Dos kilos y cuarto son 9/4 de kilo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fra2-tar-denominador",
            question: "¿Por qué el 6 va abajo?",
            steps: [
              { say: "Escribimos 6 como 6/1 y multiplicamos por su inversa, 1/6.", tex: String.raw`\frac{9}{4} \cdot \frac{1}{6} = \frac{9}{24}` },
            ],
            result: { say: "Dividir entre un número entero multiplica el denominador." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fra2-tar-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Multiplicamos lo de un tarro por los 6 tarros.", tex: String.raw`6 \cdot \frac{3}{8} = \frac{18}{8} = \frac{9}{4}` },
            ],
            result: { say: "Volvemos a los dos kilos y cuarto." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-fracciones-vela",
    setId: "e2e-fracciones",
    index: 6,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fra2-vel-queda",
            question: "¿Por qué restamos de 1?",
            steps: [
              { say: "Tomamos la vela entera como 1, o sea, 10/10." },
              { say: "Le quitamos lo que se ha gastado y nos queda 7/10." },
            ],
            result: { say: "Los 28 cm corresponden a lo que queda: 7/10." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fra2-vel-no-multiplicar",
            question: "¿Por qué no calculo 3/10 de 28?",
            steps: [
              { say: "Vemos que 28 cm no es la vela entera, es un trozo." },
              { say: "Buscamos el total a partir de una parte: dividimos, no multiplicamos." },
            ],
            result: { say: "La fracción se aplica a la vela entera, que es lo que buscamos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fra2-vel-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos lo gastado: 3/10 de 40 son 12 cm." },
              { say: "Restamos: 40 − 12 = 28 cm." },
            ],
            result: { say: "Coincide con el trozo que queda." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-fracciones-pienso",
    setId: "e2e-fracciones",
    index: 7,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fra2-pie-de",
            question: "¿Cómo se calcula 3/7 de 3 500?",
            steps: [
              { say: "Dividimos entre el denominador: 3 500 : 7 = 500." },
              { say: "Multiplicamos por el numerador: 3 · 500 = 1 500." },
            ],
            result: { say: "En junio gasta 1 500 kg." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fra2-pie-resto",
            question: "¿Hace falta restar ya?",
            steps: [
              { say: "Necesitamos lo que queda, porque la fracción de julio se aplica a eso." },
            ],
            result: { say: "Sí: julio trabaja sobre los 2 000 kg que quedan." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fra2-pie-sumar",
            question: "¿Puedo sumar 3/7 + 3/4?",
            steps: [
              { say: "Comprobamos que no: las dos fracciones no se refieren a la misma cantidad." },
              { say: "Vemos que 3/7 es del total y 3/4 es de lo que quedaba." },
            ],
            result: { say: "Solo se suman fracciones del mismo todo." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "fra2-pie-fraccion",
            question: "¿Qué fracción del total le queda?",
            steps: [
              { say: "Nos queda 1/4 de los 4/7 que había tras junio.", tex: String.raw`\frac{1}{4} \cdot \frac{4}{7} = \frac{1}{7}` },
              { say: "Calculamos un séptimo de 3 500: 500." },
            ],
            result: { say: "Le queda 1/7 del pienso: 500 kg." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-fracciones-manzanas",
    setId: "e2e-fracciones",
    index: 10,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fra2-man-reves",
            question: "¿Por qué empezamos por el final?",
            steps: [
              { say: "Del principio no sabemos nada; del final sabemos que le quedan 0." },
              { say: "Deshacemos los repartos uno a uno, de atrás hacia delante." },
            ],
            result: { say: "Ir al revés nos deja usar el único dato seguro." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fra2-man-queda",
            question: "¿Por qué le queda la mitad menos media?",
            steps: [
              { say: "Tenemos x manzanas y quitamos la mitad: nos queda la otra mitad." },
              { say: "Quitamos además media manzana: la mitad menos media." },
            ],
            result: { say: "Si da la mitad más media, le queda la mitad menos media." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fra2-man-tres",
            question: "¿Cómo sale y = 3?",
            steps: [
              { say: "Sumamos media a los dos lados: y/2 = 1 + 1/2 = 3/2." },
              { say: "Multiplicamos por 2: y = 3." },
            ],
            result: { say: "Antes de ver a Rosa tenía 3 manzanas." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "fra2-man-comprobar",
            question: "¿Cómo compruebo que son 7?",
            steps: [
              { say: "Damos a Sara 3,5 + 0,5 = 4 y nos quedan 3." },
              { say: "Damos a Rosa 1,5 + 0,5 = 2 y nos queda 1; a Francisco, 0,5 + 0,5 = 1." },
            ],
            result: { say: "Siempre da manzanas enteras y acaba con 0." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-fracciones-baile",
    setId: "e2e-fracciones",
    index: 11,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fra2-bai-igual",
            question: "¿Por qué ponemos un igual?",
            steps: [
              { say: "Contamos las parejas: cada una tiene un hombre y una mujer." },
              { say: "Deducimos que bailan tantos hombres como mujeres." },
            ],
            result: { say: "Tres cuartos de los hombres = tres quintos de las mujeres." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fra2-bai-probar",
            question: "¿Y si hay más gente, por ejemplo 40 hombres?",
            steps: [
              { say: "Calculamos: bailan 30 hombres, así que también 30 mujeres." },
              { say: "Si 30 son 3/5 de las mujeres, calculamos que hay 50." },
              { say: "Vemos que siempre hay 4 hombres por cada 5 mujeres." },
            ],
            result: { say: "La proporción no cambia, y la fracción tampoco." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fra2-bai-no-sumar",
            question: "¿Por qué no sumo 3/4 + 3/5?",
            steps: [
              { say: "Vemos que 3/4 es de los hombres y 3/5 de las mujeres: son de grupos distintos." },
              { say: "Contamos personas en vez de sumar fracciones." },
            ],
            result: { say: "Bailan 6 de 9 personas." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "fra2-bai-quienes",
            question: "¿Quiénes no bailan?",
            steps: [
              { say: "Contamos: de 4 hombres no baila 1, y de 5 mujeres no bailan 2." },
              { say: "Sumamos: 3 de 9 asistentes." },
            ],
            result: { say: "No baila 1/3 de la gente." },
          },
        ],
      },
    ],
  },
];
