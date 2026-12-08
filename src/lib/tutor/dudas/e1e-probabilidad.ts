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
    index: 2,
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
    index: 3,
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
    index: 4,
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
    index: 5,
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
];
