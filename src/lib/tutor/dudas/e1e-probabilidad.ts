import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º ESO: dudas de alumno de cada ejercicio del cuaderno `e1e-probabilidad`
 * (`src/components/lesson/notebook/ejercicios/eso1/ProbabilidadEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1E_PROBABILIDAD: ExerciseDoubts[] = [
  {
    id: "e1e-probabilidad-espacio",
    setId: "e1e-probabilidad",
    index: 0,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prob1e-esp-suceso",
            question: "¿Qué es un suceso?",
            steps: [{ say: "Llamamos suceso a algo que puede pasar o no al lanzar el dado, como «sacar par»." }],
            result: { say: "Un suceso es un grupo de resultados." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prob1e-esp-que-es",
            question: "¿Qué es el espacio muestral?",
            steps: [{ say: "Escribimos la lista de todo lo que puede salir: las 6 caras." }],
            result: { say: "Es el conjunto de todos los resultados posibles." },
          },
          {
            id: "prob1e-esp-llaves",
            question: "¿Para qué son las llaves?",
            steps: [{ say: "Usamos las llaves para encerrar los elementos de un conjunto." }],
            result: { say: "Indican que es una lista de resultados." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prob1e-esp-par",
            question: "¿Por qué no está el 0?",
            steps: [{ say: "Miramos las caras del dado: van del 1 al 6, no hay 0." }],
            result: { say: "Solo cuentan los resultados que pueden salir: 2, 4 y 6." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prob1e-esp-impar",
            question: "¿Y el suceso «sacar impar»?",
            steps: [{ say: "Escribimos los que no son pares." }],
            result: { say: "{1, 3, 5}: es el contrario de sacar par." },
          },
        ],
      },
    ],
  },
  {
    id: "e1e-probabilidad-laplace",
    setId: "e1e-probabilidad",
    index: 1,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prob1e-lap-mas-4",
            question: "¿«Más de 4» incluye el 4?",
            steps: [{ say: "Leemos «más de 4»: tiene que ser mayor que 4, así que el 4 no vale." }],
            result: { say: "No: solo el 5 y el 6." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prob1e-lap-favorables",
            question: "¿Qué es un caso favorable?",
            steps: [{ say: "Llamamos favorable a un resultado que cumple lo que nos piden." }],
            result: { say: "Aquí, el 5 y el 6." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prob1e-lap-posibles",
            question: "¿Por qué los posibles son 6?",
            steps: [{ say: "Contamos todo lo que puede salir: las 6 caras." }],
            result: { say: "Casos posibles: todos los resultados." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prob1e-lap-simplificar",
            question: "¿Por qué 2/6 es 1/3?",
            steps: [{ say: "Dividimos arriba y abajo entre 2." }],
            result: { say: "Es la misma probabilidad, simplificada." },
          },
          {
            id: "prob1e-lap-significa",
            question: "¿Qué quiere decir 1/3?",
            steps: [{ say: "Imaginamos lanzar el dado muchas veces: más o menos una de cada tres saldrá 5 o 6." }],
            result: { say: "Pasa una de cada tres veces, a la larga." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prob1e-lap-limites",
            question: "¿Puede una probabilidad ser mayor que 1?",
            steps: [{ say: "Vemos que los favorables nunca pueden ser más que los posibles." }],
            result: { say: "No: siempre está entre 0 y 1." },
          },
        ],
      },
    ],
  },
  {
    id: "e1e-probabilidad-urna",
    setId: "e1e-probabilidad",
    index: 4,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prob1e-urn-azar",
            question: "¿Qué significa «al azar»?",
            steps: [{ say: "Sacamos sin mirar: todas las bolas tienen la misma posibilidad de salir." }],
            result: { say: "Al azar: sin elegir." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prob1e-urn-total",
            question: "¿Por qué sumamos todas las bolas?",
            steps: [{ say: "Contamos los casos posibles: puede salir cualquier bola." }],
            result: { say: "10 bolas, 10 casos posibles." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prob1e-urn-mitad",
            question: "¿Por qué sale justo la mitad?",
            steps: [{ say: "Vemos que 5 de las 10 bolas son azules: la mitad." }],
            result: { say: "5/10 = 1/2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prob1e-urn-no-roja",
            question: "¿Por qué se suman azules y verdes?",
            steps: [{ say: "Contamos todas las bolas que no son rojas: 5 azules y 2 verdes." }],
            result: { say: "7 favorables de 10." },
          },
          {
            id: "prob1e-urn-contrario",
            question: "¿Hay otra forma?",
            steps: [{ say: "Restamos de 1 la probabilidad de roja.", tex: String.raw`1 - \frac{3}{10} = \frac{7}{10}` }],
            result: { say: "Sí: con el suceso contrario sale lo mismo." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prob1e-urn-verde",
            question: "¿Qué color es el menos probable?",
            steps: [{ say: "Buscamos el color con menos bolas: verde, 2." }],
            result: { say: "Verde, con 2/10 = 1/5." },
          },
        ],
      },
    ],
  },
  {
    id: "e1e-probabilidad-monedas",
    setId: "e1e-probabilidad",
    index: 5,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prob1e-mon-tres",
            question: "¿No hay solo 3 resultados: dos caras, dos cruces o una de cada?",
            steps: [{ say: "Distinguimos las monedas: cara-cruz y cruz-cara son dos resultados distintos." }],
            result: { say: "Hay 4 resultados igual de probables, no 3." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prob1e-mon-arbol",
            question: "¿Cómo se dibuja el árbol?",
            steps: [{ say: "Sacamos dos ramas para la primera moneda, cara y cruz, y de cada una otras dos para la segunda." }],
            result: { say: "Cada camino es un resultado." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prob1e-mon-lista",
            question: "¿Cuáles son los 4 resultados?",
            steps: [{ say: "Escribimos los caminos del árbol.", tex: String.raw`CC \quad CX \quad XC \quad XX` }],
            result: { say: "CX y XC tienen una cara y una cruz." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prob1e-mon-dos-caras",
            question: "¿Y dos caras?",
            steps: [{ say: "Contamos: solo CC." }],
            result: { say: "1/4: menos probable que una de cada." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prob1e-mon-suma",
            question: "¿Cómo compruebo que no me falta nada?",
            steps: [{ say: "Sumamos las probabilidades de todo lo que puede pasar.", tex: String.raw`\frac{1}{4} + \frac{2}{4} + \frac{1}{4} = 1` }],
            result: { say: "Suman 1: están todos los casos." },
          },
        ],
      },
    ],
  },
  {
    id: "e1e-probabilidad-dos-dados",
    setId: "e1e-probabilidad",
    index: 10,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prob1e-dad-suma",
            question: "¿Cuánto puede sumar?",
            steps: [{ say: "Calculamos la menor, 1 + 1 = 2, y la mayor, 6 + 6 = 12." }],
            result: { say: "Entre 2 y 12, pero no todas las sumas son igual de probables." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prob1e-dad-36",
            question: "¿Por qué 36 casos?",
            steps: [{ say: "Combinamos cada cara del primer dado con las 6 del segundo: 6 filas de 6." }],
            result: { say: "6 · 6 = 36." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prob1e-dad-casillas",
            question: "¿Cuáles suman 7?",
            steps: [{ say: "Escribimos las parejas.", tex: String.raw`(1,6)\ (2,5)\ (3,4)\ (4,3)\ (5,2)\ (6,1)` }],
            result: { say: "Son 6 parejas." },
          },
          {
            id: "prob1e-dad-orden",
            question: "¿(1, 6) y (6, 1) no son lo mismo?",
            steps: [{ say: "Pensamos en dados de colores: 1 en el rojo y 6 en el azul no es lo mismo que al revés." }],
            result: { say: "Son resultados distintos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prob1e-dad-mas",
            question: "¿Es la suma más probable?",
            steps: [{ say: "Comparamos con otras: el 2 y el 12 solo salen de una forma." }],
            result: { say: "Sí: el 7 es la suma que más sale." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prob1e-dad-12",
            question: "¿Y que sumen 12?",
            steps: [{ say: "Contamos: solo (6, 6)." }],
            result: { say: "1/36." },
          },
        ],
      },
    ],
  },
  {
    id: "e1e-probabilidad-chincheta",
    setId: "e1e-probabilidad",
    index: 11,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prob1e-chi-estimar",
            question: "¿Por qué «estima» y no «calcula»?",
            steps: [{ say: "Vemos que no podemos saber la probabilidad exacta: solo aproximarla con un experimento." }],
            result: { say: "Damos un valor aproximado." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prob1e-chi-simetrica",
            question: "¿Qué significa que no es simétrica?",
            steps: [{ say: "Comparamos con una moneda: sus dos caras son iguales. La chincheta tiene una punta de un lado y una cabeza plana del otro." }],
            result: { say: "No cae igual de un lado que del otro." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prob1e-chi-frecuencia",
            question: "¿Qué es la frecuencia relativa?",
            steps: [{ say: "Dividimos las veces que pasa entre las veces que lo intentamos." }],
            result: { say: "30 de 50, que es 0,6." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prob1e-chi-mas",
            question: "¿Y si la lanzo 1 000 veces?",
            steps: [{ say: "Repetimos más veces y la frecuencia se acerca más a la probabilidad real." }],
            result: { say: "Más lanzamientos, mejor estimación." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prob1e-chi-otra",
            question: "¿Y la probabilidad de caer de lado?",
            steps: [{ say: "Restamos de 1.", tex: String.raw`1 - 0{,}6 = 0{,}4` }],
            result: { say: "Aproximadamente 0,4." },
          },
        ],
      },
    ],
  },
  /* 2 · Seguro o imposible. */
  {
    id: "e1e-probabilidad-seguro",
    setId: "e1e-probabilidad",
    index: 2,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pro1b-seguro-1",
            question: "¿Qué es seguro?",
            steps: [{ say: "Comprobamos que pasa con cualquier ficha que saquemos." }],
            result: { say: "Menor que 5: seguro." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pro1b-seguro-2",
            question: "¿Qué es imposible?",
            steps: [{ say: "Buscamos alguna ficha mayor que 4 y no encontramos ninguna." }],
            result: { say: "Imposible." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pro1b-seguro-3",
            question: "¿Y si unas sí y otras no?",
            steps: [{ say: "Vemos que depende de la ficha: puede pasar o no." }],
            result: { say: "Ni seguro ni imposible." },
          },
        ],
      },
    ],
  },
  /* 3 · Múltiplo de 3 o mayor que 5. */
  {
    id: "e1e-probabilidad-multiplo-mayor",
    setId: "e1e-probabilidad",
    index: 3,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pro1b-multiplo-mayor-1",
            question: "¿Qué son casos posibles?",
            steps: [{ say: "Contamos todo lo que puede salir: las 8 fichas." }],
            result: { say: "8 casos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pro1b-multiplo-mayor-2",
            question: "¿Cuáles son múltiplos de 3?",
            steps: [{ say: "Buscamos los que salen en la tabla del 3: 3 y 6." }],
            result: { say: "Dos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pro1b-multiplo-mayor-3",
            question: "¿Incluye el 5?",
            steps: [{ say: "Leemos «mayor que 5»: el 5 no cuenta." }],
            result: { say: "6, 7 y 8." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "pro1b-multiplo-mayor-4",
            question: "¿Por qué no 5 casos?",
            steps: [{ say: "Contamos el 6 una sola vez aunque esté en las dos listas." }],
            result: { say: "4 casos." },
          },
        ],
      },
      {
        at: 5,
        doubts: [
          {
            id: "pro1b-multiplo-mayor-5",
            question: "¿Cómo simplifico?",
            steps: [{ say: "Dividimos 4 y 8 entre 4." }],
            result: { say: "1/2." },
          },
        ],
      },
    ],
  },
  /* 6 · Dado con colores. */
  {
    id: "e1e-probabilidad-dado-colores",
    setId: "e1e-probabilidad",
    index: 6,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pro1b-dado-colores-1",
            question: "¿Por qué 6 y no 3?",
            steps: [{ say: "Contamos caras, que son igual de probables; los colores no lo son." }],
            result: { say: "6 casos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pro1b-dado-colores-2",
            question: "¿Por qué 3/6?",
            steps: [{ say: "Contamos las caras rojas: 3 de las 6." }],
            result: { say: "1/2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pro1b-dado-colores-3",
            question: "¿Cómo simplifico 2/6?",
            steps: [{ say: "Dividimos los dos números entre 2." }],
            result: { say: "1/3." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "pro1b-dado-colores-4",
            question: "¿Por qué es la menor?",
            steps: [{ say: "Comparamos: solo hay una cara azul." }],
            result: { say: "1/6." },
          },
        ],
      },
      {
        at: 5,
        doubts: [
          {
            id: "pro1b-dado-colores-5",
            question: "¿Por qué suman 1?",
            steps: [{ say: "Pensamos que siempre sale algún color: entre los tres cubren todos los casos." }],
            result: { say: "6/6 = 1." },
          },
        ],
      },
    ],
  },
  /* 7 · La baraja española. */
  {
    id: "e1e-probabilidad-baraja",
    setId: "e1e-probabilidad",
    index: 7,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pro1b-baraja-1",
            question: "¿Por qué 40?",
            steps: [{ say: "Multiplicamos 4 palos por 10 cartas." }],
            result: { say: "40 casos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pro1b-baraja-2",
            question: "¿Cuántos reyes hay?",
            steps: [{ say: "Contamos un rey en cada palo." }],
            result: { say: "4 reyes: 1/10." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pro1b-baraja-3",
            question: "¿Por qué 30?",
            steps: [{ say: "Quitamos las 10 copas a las 40 cartas." }],
            result: { say: "3/4." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "pro1b-baraja-4",
            question: "¿Por qué 4 + 4?",
            steps: [{ say: "Sumamos los cuatro cuatros y los cuatro seises, que no se repiten." }],
            result: { say: "1/5." },
          },
        ],
      },
      {
        at: 5,
        doubts: [
          {
            id: "pro1b-baraja-5",
            question: "¿Qué son figuras?",
            steps: [{ say: "Contamos sota, caballo y rey: 3 por palo." }],
            result: { say: "12 figuras: 3/10." },
          },
        ],
      },
    ],
  },
  /* 8 · Piscina o senderismo. */
  {
    id: "e1e-probabilidad-campamento",
    setId: "e1e-probabilidad",
    index: 8,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pro1b-campamento-1",
            question: "¿Por qué restamos?",
            steps: [{ say: "Pensamos que cada persona elige una de las dos cosas: el resto va a senderismo." }],
            result: { say: "18 chicos y 5 chicas." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pro1b-campamento-2",
            question: "¿Para qué los totales?",
            steps: [{ say: "Sumamos filas y columnas para tener a mano cada grupo." }],
            result: { say: "50 personas." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pro1b-campamento-3",
            question: "¿Por qué 20/50?",
            steps: [{ say: "Contamos las chicas entre todas las personas." }],
            result: { say: "2/5." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "pro1b-campamento-4",
            question: "¿Por qué 23?",
            steps: [{ say: "Sumamos 18 chicos y 5 chicas de senderismo." }],
            result: { say: "23/50." },
          },
        ],
      },
      {
        at: 5,
        doubts: [
          {
            id: "pro1b-campamento-5",
            question: "¿Por qué solo 18?",
            steps: [{ say: "Buscamos a quien cumple las dos cosas a la vez: chico y senderismo." }],
            result: { say: "9/25." },
          },
        ],
      },
    ],
  },
  /* 9 · Dos bolas a la vez. */
  {
    id: "e1e-probabilidad-dos-bolas",
    setId: "e1e-probabilidad",
    index: 9,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pro1b-dos-bolas-1",
            question: "¿Por qué 3 + 2 + 1?",
            steps: [{ say: "Escribimos las parejas sin repetir: roja con tres, azul con dos y verde con una." }],
            result: { say: "6 parejas." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pro1b-dos-bolas-2",
            question: "¿Por qué solo una?",
            steps: [{ say: "Buscamos la pareja verde-azul: sale una vez, porque a la vez no hay orden." }],
            result: { say: "1/6." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pro1b-dos-bolas-3",
            question: "¿Cuáles no tienen blanca?",
            steps: [{ say: "Escribimos: roja-azul, roja-verde y azul-verde." }],
            result: { say: "3 de 6: 1/2." },
          },
        ],
      },
    ],
  },
  /* 12 · Frecuencias en el bombo. */
  {
    id: "e1e-probabilidad-bombo",
    setId: "e1e-probabilidad",
    index: 12,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pro1b-bombo-1",
            question: "¿Qué es la frecuencia relativa?",
            steps: [{ say: "Dividimos las veces que pasa entre el total de extracciones." }],
            result: { say: "0,32." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pro1b-bombo-2",
            question: "¿Cuáles son impares?",
            steps: [{ say: "Tomamos 1, 3, 5, 7 y 9 y sumamos sus veces." }],
            result: { say: "0,55." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pro1b-bombo-3",
            question: "¿Qué significa «A y B»?",
            steps: [{ say: "Buscamos los números que cumplen las dos: múltiplo de 3 e impar." }],
            result: { say: "3 y 9." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "pro1b-bombo-4",
            question: "¿Por qué restamos 21?",
            steps: [{ say: "Quitamos el 3 y el 9, que habíamos contado en A y en B." }],
            result: { say: "0,66." },
          },
        ],
      },
    ],
  },
  /* 13 · Suma 9 o 10 con dos dados. */
  {
    id: "e1e-probabilidad-dos-dados-13",
    setId: "e1e-probabilidad",
    index: 13,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pro1b-dos-dados-1",
            question: "¿Por qué 36?",
            steps: [{ say: "Dibujamos una tabla de 6 por 6: cada casilla es un resultado." }],
            result: { say: "36 casos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pro1b-dos-dados-2",
            question: "¿Cuáles suman 9?",
            steps: [{ say: "Escribimos 3-6, 4-5, 5-4 y 6-3; y para 10, 4-6, 5-5 y 6-4." }],
            result: { say: "4 y 3 casos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pro1b-dos-dados-3",
            question: "¿Por qué sumamos?",
            steps: [{ say: "Juntamos las dos sumas porque no pueden salir a la vez." }],
            result: { say: "7/36." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "pro1b-dos-dados-4",
            question: "¿Qué es menor que 4?",
            steps: [{ say: "Buscamos sumas 2 y 3: 1-1, 1-2 y 2-1." }],
            result: { say: "3 casos." },
          },
        ],
      },
      {
        at: 5,
        doubts: [
          {
            id: "pro1b-dos-dados-5",
            question: "¿Cómo simplifico?",
            steps: [{ say: "Dividimos 3 y 36 entre 3." }],
            result: { say: "1/12." },
          },
        ],
      },
    ],
  },
];
