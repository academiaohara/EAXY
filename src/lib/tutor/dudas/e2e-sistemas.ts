import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º ESO: dudas de alumno de cada ejercicio del cuaderno `e2e-sistemas`
 * (`src/components/lesson/notebook/ejercicios/eso2/SistemasEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2E_SISTEMAS: ExerciseDoubts[] = [
  /* 0 · ¿(3, 1) es solución de x + y = 4, 2x − y = 5? → sí. */
  {
    id: "e2e-sistemas-es-solucion",
    setId: "e2e-sistemas",
    index: 0,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "sis2-es-que-es",
            question: "¿Qué es un sistema de ecuaciones?",
            steps: [
              { say: "Tenemos dos ecuaciones con las mismas dos incógnitas, x e y." },
              { say: "Buscamos valores que cumplan las dos a la vez." },
            ],
            result: { say: "Un sistema son varias ecuaciones que se tienen que cumplir juntas." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "sis2-es-sustituir",
            question: "¿Cómo se sustituye?",
            steps: [{ say: "Cambiamos la x por 3 y la y por 1.", tex: String.raw`x + y \to 3 + 1 = 4` }],
            result: { say: "Da 4, como pide la ecuación: la primera se cumple." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis2-es-segunda",
            question: "¿Por qué hay que mirar también la segunda?",
            steps: [
              { say: "Recordamos que tiene que cumplir las dos, no solo una." },
              { say: "Lo vemos con (2, 2): cumple la primera, 2 + 2 = 4, pero en la segunda da 2 y no 5.", tex: String.raw`2 \cdot 2 - 2 = 2` },
            ],
            result: { say: "Muchas parejas cumplen una sola ecuación; la solución cumple las dos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis2-es-rectas",
            question: "¿Por qué está en las dos rectas?",
            steps: [
              { say: "Dibujamos cada ecuación: sus soluciones forman una recta." },
              { say: "Si el punto cumple las dos, lo encontramos en las dos rectas: es donde se cortan." },
            ],
            result: { say: "La solución es el punto de corte." },
          },
        ],
      },
    ],
  },

  /* 1 · x + y = 10, x − y = 2 → (6, 4). */
  {
    id: "e2e-sistemas-sustitucion",
    setId: "e2e-sistemas",
    index: 1,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis2-sus-despejar",
            question: "¿Cómo se despeja la y?",
            steps: [{ say: "Pasamos la x al otro lado restando.", tex: String.raw`x + y = 10 \to y = 10 - x` }],
            result: { say: "y = 10 − x." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis2-sus-parentesis",
            question: "¿Por qué el paréntesis en x − (10 − x)?",
            steps: [
              { say: "Cambiamos la y entera por 10 − x, y delante hay un menos." },
              { say: "Cambiamos el signo de los dos términos.", tex: String.raw`x - (10 - x) = x - 10 + x` },
            ],
            result: { say: "Sin paréntesis nos olvidaríamos de cambiar el signo de la x." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis2-sus-2x",
            question: "¿Por qué sale 2x?",
            steps: [
              { say: "Juntamos x + x.", tex: String.raw`x + x = 2x` },
              { say: "Sumamos 10 y dividimos entre 2.", tex: String.raw`2x = 12 \to x = 6` },
            ],
            result: { say: "x = 6." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sis2-sus-comprobar",
            question: "¿Cómo compruebo (6, 4)?",
            steps: [{ say: "Sustituimos en las dos.", tex: String.raw`6 + 4 = 10 \qquad 6 - 4 = 2` }],
            result: { say: "Cumple las dos." },
          },
        ],
      },
    ],
  },

  /* 2 · 2x + y = 7, 3x − 2y = 0 → (2, 3). */
  {
    id: "e2e-sistemas-coeficientes",
    setId: "e2e-sistemas",
    index: 3,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis2-coe-cual",
            question: "¿Por qué despejamos la y de la primera?",
            steps: [
              { say: "Buscamos una letra sin número delante: así no salen fracciones." },
              { say: "En la primera vemos la y sola.", tex: String.raw`y = 7 - 2x` },
            ],
            result: { say: "Despejamos la más cómoda." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis2-coe-sustituir",
            question: "¿Por qué ponemos 2(7 − 2x)?",
            steps: [{ say: "Vemos que en la segunda pone 2y; cambiamos la y por 7 − 2x y el 2 multiplica a todo." }],
            result: { say: "El paréntesis asegura que el 2 multiplica a los dos términos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis2-coe-mas-4x",
            question: "¿Por qué sale +4x?",
            steps: [
              { say: "Multiplicamos −2 por −2x: menos por menos, más.", tex: String.raw`-2 \cdot (-2x) = 4x` },
              { say: "Juntamos las x.", tex: String.raw`3x + 4x = 7x` },
            ],
            result: { say: "7x = 14, así que x = 2." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sis2-coe-y",
            question: "¿Cómo compruebo (2, 3)?",
            steps: [{ say: "Sustituimos en la segunda.", tex: String.raw`3 \cdot 2 - 2 \cdot 3 = 6 - 6 = 0` }],
            result: { say: "Da 0: está bien." },
          },
        ],
      },
    ],
  },

  /* 3 · Tres soluciones de x + 2y = 8. */
  {
    id: "e2e-sistemas-infinitas",
    setId: "e2e-sistemas",
    index: 4,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis2-inf-despejar",
            question: "¿Cómo se despeja la y?",
            steps: [
              { say: "Pasamos la x restando.", tex: String.raw`2y = 8 - x` },
              { say: "Dividimos entre 2.", tex: String.raw`y = \frac{8 - x}{2}` },
            ],
            result: { say: "Así damos valores a x y calculamos y." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis2-inf-pares",
            question: "¿Por qué valores pares?",
            steps: [
              { say: "Probamos con x = 1.", tex: String.raw`y = \frac{7}{2} = 3{,}5` },
              { say: "Nos sale decimal; con x par, 8 − x es par y se divide bien entre 2." },
            ],
            result: { say: "Es solo por comodidad: los impares también valen." },
          },
          {
            id: "sis2-inf-calcular",
            question: "¿Cómo sale y = 3 con x = 2?",
            steps: [{ say: "Sustituimos.", tex: String.raw`y = \frac{8 - 2}{2} = \frac{6}{2} = 3` }],
            result: { say: "(2, 3) es una solución." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis2-inf-recta",
            question: "¿Por qué hay infinitas?",
            steps: [
              { say: "Podemos dar a x cualquier valor y siempre nos sale una y." },
              { say: "Todos esos puntos los encontramos en una misma recta." },
            ],
            result: { say: "Una ecuación con dos incógnitas tiene infinitas soluciones: una recta." },
          },
        ],
      },
    ],
  },

  /* 4 · Gallinas y conejos: x + y = 30, 2x + 4y = 80 → 20 y 10. */
  {
    id: "e2e-sistemas-granja",
    setId: "e2e-sistemas",
    index: 8,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis2-gra-cabezas",
            question: "¿Por qué las cabezas dan x + y?",
            steps: [{ say: "Contamos una cabeza por animal: sumamos gallinas y conejos." }],
            result: { say: "Cabezas = número de animales = 30." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis2-gra-patas",
            question: "¿De dónde sale 2x + 4y?",
            steps: [
              { say: "Contamos 2 patas por gallina: 2x." },
              { say: "Contamos 4 por conejo: 4y." },
            ],
            result: { say: "Sumamos: 2x + 4y = 80." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis2-gra-sustituir",
            question: "¿De dónde sale 30 − y?",
            steps: [{ say: "Despejamos x de la primera.", tex: String.raw`x + y = 30 \to x = 30 - y` }],
            result: { say: "La metemos en la segunda." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sis2-gra-resolver",
            question: "¿Cómo sale y = 10?",
            steps: [
              { say: "Quitamos el paréntesis y juntamos las y.", tex: String.raw`60 - 2y + 4y = 60 + 2y` },
              { say: "Restamos 60 y dividimos entre 2.", tex: String.raw`2y = 20 \to y = 10` },
            ],
            result: { say: "10 conejos y 30 − 10 = 20 gallinas." },
          },
          {
            id: "sis2-gra-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [{ say: "Contamos patas.", tex: String.raw`2 \cdot 20 + 4 \cdot 10 = 40 + 40 = 80` }],
            result: { say: "80 patas y 30 cabezas: correcto." },
          },
        ],
      },
    ],
  },

  /* 5 · Entradas: 3a + 2n = 31, 2a + 4n = 30 → a = 8, n = 3,5. */
  {
    id: "e2e-sistemas-cine",
    setId: "e2e-sistemas",
    index: 9,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis2-cin-letras",
            question: "¿Por qué a y n y no x e y?",
            steps: [{ say: "Elegimos letras que recuerdan lo que son: a de adulto, n de niño." }],
            result: { say: "Puede ser cualquier letra; así se lee mejor." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis2-cin-dividir",
            question: "¿Por qué dividimos la segunda entre 2?",
            steps: [
              { say: "Vemos que 2, 4 y 30 son pares: dividimos todo entre 2.", tex: String.raw`2a + 4n = 30 \to a + 2n = 15` },
              { say: "Así la a queda sin número y la despejamos fácil." },
            ],
            result: { say: "Simplificamos para despejar sin fracciones." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis2-cin-45",
            question: "¿De dónde sale 45 − 4n?",
            steps: [
              { say: "Multiplicamos 3 por los dos términos.", tex: String.raw`3\,(15 - 2n) = 45 - 6n` },
              { say: "Juntamos −6n + 2n.", tex: String.raw`-6n + 2n = -4n` },
            ],
            result: { say: "45 − 4n = 31." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sis2-cin-decimal",
            question: "¿Puede salir 3,5?",
            steps: [
              { say: "Resolvemos.", tex: String.raw`4n = 45 - 31 = 14 \to n = 14 : 4 = 3{,}5` },
              { say: "Recordamos que es un precio: 3,50 € tiene sentido." },
            ],
            result: { say: "Sí: los precios pueden llevar céntimos." },
          },
          {
            id: "sis2-cin-a",
            question: "¿Cómo sale a = 8?",
            steps: [{ say: "Sustituimos n = 3,5 en a = 15 − 2n.", tex: String.raw`a = 15 - 2 \cdot 3{,}5 = 15 - 7 = 8` }],
            result: { say: "La entrada de adulto cuesta 8 €." },
          },
        ],
      },
      {
        at: 5,
        doubts: [
          {
            id: "sis2-cin-segunda",
            question: "¿Hace falta comprobar la segunda también?",
            steps: [{ say: "Lo hacemos para estar seguros.", tex: String.raw`2 \cdot 8 + 4 \cdot 3{,}5 = 16 + 14 = 30` }],
            result: { say: "También se cumple." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-sistemas-suma-diferencia",
    setId: "e2e-sistemas",
    index: 2,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis2-sd-mayor",
            question: "¿Por qué x es el mayor?",
            steps: [
              { say: "Escribimos la diferencia como mayor menos menor, para que salga positiva: x − y = 11." },
            ],
            result: { say: "Así la diferencia es 11 y no −11." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis2-sd-despejar",
            question: "¿Por qué despejo en la segunda?",
            steps: [
              { say: "Elegimos la ecuación donde despejar es más fácil: aquí la x no lleva número delante." },
              { say: "Pasamos la y sumando al otro lado." },
            ],
            result: { say: "x = 11 + y." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis2-sd-sustituir",
            question: "¿Qué es sustituir?",
            steps: [
              { say: "Cambiamos la x de la primera ecuación por lo que vale, 11 + y." },
              { say: "Nos queda una ecuación con una sola incógnita." },
            ],
            result: { say: "Con una incógnita ya sabemos resolver." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sis2-sd-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Sumamos: 37 + 26 = 63. Restamos: 37 − 26 = 11." },
            ],
            result: { say: "Cumplen las dos condiciones." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-sistemas-regalo",
    setId: "e2e-sistemas",
    index: 5,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis2-reg-dos",
            question: "¿Por qué dos letras?",
            steps: [
              { say: "No conocemos ni lo de Alejandro ni lo de Palmira: usamos una letra para cada uno." },
              { say: "Necesitamos dos ecuaciones; el enunciado nos da dos datos." },
            ],
            result: { say: "Dos incógnitas, dos ecuaciones." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis2-reg-doble",
            question: "¿Por qué el 2 multiplica a lo de él?",
            steps: [
              { say: "Leemos: ella tendría el doble que él. Lo de ella es igual a dos veces lo de él." },
              { say: "Ponemos el paréntesis porque es el doble de todo x − 1,5." },
            ],
            result: { say: "Lo de ella = 2 · lo de él." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis2-reg-45",
            question: "¿De dónde sale −4,5?",
            steps: [
              { say: "Quitamos el paréntesis: 2x − 3." },
              { say: "Pasamos el 1,5 restando: −3 − 1,5 = −4,5." },
            ],
            result: { say: "y = 2x − 4,5." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sis2-reg-195",
            question: "¿Cómo sale 19,5?",
            steps: [
              { say: "Pasamos el −4,5 sumando: 15 + 4,5 = 19,5." },
              { say: "Dividimos entre 3: 6,5." },
            ],
            result: { say: "Alejandro tiene 6,50 €." },
          },
        ],
      },
      {
        at: 5,
        doubts: [
          {
            id: "sis2-reg-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Hacemos el regalo: él se queda con 5 € y ella con 10 €." },
              { say: "Comprobamos que 10 es el doble de 5." },
            ],
            result: { say: "Cumple el enunciado." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-sistemas-primas",
    setId: "e2e-sistemas",
    index: 6,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis2-pri-triple",
            question: "¿Por qué x = 3y y no 3x = y?",
            steps: [
              { say: "Vemos que Cristina es la mayor: su edad es la que vale tres veces la otra." },
              { say: "Probamos con números: si María tiene 5, Cristina tiene 15 = 3 · 5." },
            ],
            result: { say: "La edad de Cristina es 3 por la de María." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis2-pri-diez",
            question: "¿Por qué sumamos 10 a las dos?",
            steps: [
              { say: "Pasamos diez años para todas: las dos cumplen 10 años más." },
            ],
            result: { say: "Dentro de 10 años: x + 10 e y + 10." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis2-pri-paren",
            question: "¿De dónde sale 2y + 20?",
            steps: [
              { say: "Multiplicamos el 2 por los dos términos del paréntesis: 2 · y y 2 · 10." },
            ],
            result: { say: "2(y + 10) = 2y + 20." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sis2-pri-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Comprobamos hoy: 30 es el triple de 10." },
              { say: "Dentro de 10 años tienen 40 y 20: vemos que 40 es el doble de 20." },
            ],
            result: { say: "Cumple las dos condiciones." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-sistemas-parcela",
    setId: "e2e-sistemas",
    index: 7,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis2-par-perimetro",
            question: "¿Por qué 2x + 2y?",
            steps: [
              { say: "Damos la vuelta a la parcela: dos lados largos y dos lados anchos." },
            ],
            result: { say: "El perímetro de un rectángulo es 2x + 2y." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis2-par-mitad",
            question: "¿Puedo dividir una ecuación entre 2?",
            steps: [
              { say: "Dividimos los dos miembros entre el mismo número y la igualdad se mantiene." },
            ],
            result: { say: "Sí: x + y = 105 dice lo mismo, con números más pequeños." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis2-par-sumar",
            question: "¿Por qué sumamos las ecuaciones?",
            steps: [
              { say: "Vemos que en una hay −y y en la otra +y: al sumar, se anulan." },
              { say: "Nos queda x + x = 25 + 105." },
            ],
            result: { say: "Es el método de reducción: eliminamos una incógnita." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sis2-par-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Restamos: 65 − 40 = 25. Calculamos el perímetro: 2 · 65 + 2 · 40 = 210." },
            ],
            result: { say: "Cumple las dos condiciones." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-sistemas-cafes",
    setId: "e2e-sistemas",
    index: 10,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis2-caf-plantear",
            question: "¿Por qué 2c + t?",
            steps: [
              { say: "Sumamos lo que cuestan dos cafés, 2c, y una tostada, t." },
            ],
            result: { say: "Cada pedido es una ecuación." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis2-caf-entre3",
            question: "¿Por qué dividimos entre 3?",
            steps: [
              { say: "Vemos que hoy pedimos tres veces lo mismo: tres cafés con tres tostadas." },
              { say: "Dividimos entre 3 y nos queda lo que cuesta un café con una tostada." },
            ],
            result: { say: "Un desayuno de café y tostada: 2,10 €." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis2-caf-restar",
            question: "¿Por qué restamos?",
            steps: [
              { say: "Comparamos los dos pedidos: el de ayer tiene un café más y la misma tostada." },
              { say: "Deducimos que la diferencia de precio es lo que cuesta ese café de más." },
            ],
            result: { say: "Un café cuesta 3 − 2,10 = 0,90 €." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sis2-caf-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos ayer: 2 · 0,90 + 1,20 = 3." },
              { say: "Calculamos hoy: 3 · 0,90 + 3 · 1,20 = 6,30." },
            ],
            result: { say: "Los dos tiques cuadran." },
          },
        ],
      },
    ],
  },
];
