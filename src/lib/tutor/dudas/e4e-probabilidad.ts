import type { ExerciseDoubts } from "../doubts";

/**
 * 4.º ESO: dudas de alumno de cada ejercicio del cuaderno `e4e-probabilidad`
 * (`src/components/lesson/notebook/ejercicios/eso4/ProbabilidadEjercicios.tsx`). Una entrada por ejercicio, con `index`
 * desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E4E_PROBABILIDAD: ExerciseDoubts[] = [
  {
    id: "e4e-probabilidad-laplace",
    setId: "e4e-probabilidad",
    index: 0,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prob4e-lap-multiplo",
            question: "¿Qué números son múltiplos de 3?",
            steps: [{ say: "Buscamos los que salen en la tabla del 3: 3, 6, 9… En un dado solo están el 3 y el 6." }],
            result: { say: "En el dado, los múltiplos de 3 son el 3 y el 6." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prob4e-lap-espacio",
            question: "¿Qué es E?",
            steps: [{ say: "Llamamos E, espacio muestral, a la lista de todos los resultados posibles del experimento." }],
            result: { say: "E son los seis resultados del dado." },
          },
          {
            id: "prob4e-lap-igual",
            question: "¿Por qué importa que sean igual de probables?",
            steps: [{ say: "Pensamos en un dado trucado que saca más seises: contar casos ya no serviría." }],
            result: { say: "La regla de Laplace solo vale si todos los resultados tienen la misma probabilidad." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prob4e-lap-suceso",
            question: "¿Qué es un suceso?",
            steps: [{ say: "Llamamos suceso a un grupo de resultados que nos interesa; aquí, A es «sacar múltiplo de 3»." }],
            result: { say: "A es el suceso, y sus resultados son los casos favorables." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prob4e-lap-simplificar",
            question: "¿Por qué 2/6 es 1/3?",
            steps: [{ say: "Simplificamos dividiendo arriba y abajo entre 2.", tex: String.raw`\frac{2}{6} = \frac{2 : 2}{6 : 2} = \frac{1}{3}` }],
            result: { say: "Es la misma fracción, simplificada." },
          },
          {
            id: "prob4e-lap-significa",
            question: "¿Qué significa una probabilidad de 1/3?",
            steps: [{ say: "Imaginamos lanzar el dado muchas veces: más o menos una de cada tres saldrá 3 o 6." }],
            result: { say: "A la larga, ocurre en un tercio de los lanzamientos." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prob4e-lap-porcentaje",
            question: "¿Cuánto es en porcentaje?",
            steps: [{ say: "Dividimos y multiplicamos por 100.", tex: String.raw`\frac{1}{3} \approx 0{,}333 \to 33{,}3\,\%` }],
            result: { say: "Más o menos un 33 %." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-probabilidad-contrario",
    setId: "e4e-probabilidad",
    index: 1,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prob4e-con-no-roja",
            question: "¿«No roja» quiere decir azul o verde?",
            steps: [{ say: "Vemos que si no es roja, solo puede ser azul o verde." }],
            result: { say: "Sí: no roja es lo mismo que azul o verde." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prob4e-con-10",
            question: "¿De dónde sale el 10?",
            steps: [{ say: "Sumamos todas las bolas.", tex: String.raw`5 + 3 + 2 = 10` }],
            result: { say: "Son las bolas que hay en la urna." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prob4e-con-por-que-1",
            question: "¿Por qué se resta de 1?",
            steps: [
              { say: "Vemos que o sale roja o no sale: no hay otra opción, así que las dos probabilidades suman 1." },
              { say: "Despejamos la del contrario.", tex: String.raw`P(\text{no roja}) = 1 - P(\text{roja})` },
            ],
            result: { say: "Un suceso y su contrario suman siempre 1." },
          },
          {
            id: "prob4e-con-contar",
            question: "¿No se podría contar directamente?",
            steps: [{ say: "Contamos azules y verdes: 3 + 2 = 5 de 10.", tex: String.raw`\frac{5}{10} = \frac{1}{2}` }],
            result: { say: "Sí, y sale lo mismo." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prob4e-con-iguales",
            question: "¿Es casualidad que salga lo mismo que roja?",
            steps: [{ say: "Vemos que hay tantas rojas, 5, como no rojas, 5." }],
            result: { say: "No es casualidad: la mitad de las bolas son rojas." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-probabilidad-union",
    setId: "e4e-probabilidad",
    index: 3,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prob4e-uni-baraja",
            question: "¿Cómo es la baraja española?",
            steps: [
              { say: "Contamos 4 palos: oros, copas, espadas y bastos." },
              { say: "Contamos 10 cartas por palo: del 1 al 7, sota, caballo y rey.", tex: String.raw`4 \cdot 10 = 40` },
            ],
            result: { say: "40 cartas: 4 palos de 10, con 3 figuras por palo." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prob4e-uni-12",
            question: "¿Por qué hay 12 figuras?",
            steps: [{ say: "Multiplicamos las 3 figuras por los 4 palos.", tex: String.raw`3 \cdot 4 = 12` }],
            result: { say: "Sota, caballo y rey en cada uno de los 4 palos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prob4e-uni-dos-veces",
            question: "¿Por qué las figuras de oros están contadas dos veces?",
            steps: [{ say: "Vemos que la sota, el caballo y el rey de oros están entre los 10 oros y también entre las 12 figuras." }],
            result: { say: "Son oros y figuras a la vez: al sumar las dos listas, aparecen dos veces." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prob4e-uni-contar",
            question: "¿Cómo lo compruebo contando cartas?",
            steps: [
              { say: "Contamos los 10 oros." },
              { say: "Añadimos las figuras que no son de oros: 3 de cada uno de los otros 3 palos.", tex: String.raw`10 + 9 = 19` },
            ],
            result: { say: "Son 19 cartas favorables de 40." },
          },
          {
            id: "prob4e-uni-o",
            question: "¿«Oros o figura» incluye las que son las dos cosas?",
            steps: [{ say: "Leemos la «o» de probabilidad como «al menos una de las dos cosas»: también vale si se cumplen las dos." }],
            result: { say: "Sí: el rey de oros cuenta, pero una sola vez." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prob4e-uni-ni",
            question: "¿Y la probabilidad de que no sea ni oros ni figura?",
            steps: [{ say: "Restamos de 1.", tex: String.raw`1 - \frac{19}{40} = \frac{21}{40}` }],
            result: { say: "21/40." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-probabilidad-independientes",
    setId: "e4e-probabilidad",
    index: 4,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prob4e-ind-casos",
            question: "¿Cuántos resultados tiene el experimento?",
            steps: [{ say: "Combinamos cada lado de la moneda con cada cara del dado.", tex: String.raw`2 \cdot 6 = 12` }],
            result: { say: "Hay 12 resultados, todos igual de probables." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prob4e-ind-que-es",
            question: "¿Qué significa que sean independientes?",
            steps: [{ say: "Comprobamos que lo que salga en la moneda no cambia nada en el dado, ni al revés." }],
            result: { say: "Independientes: el resultado de uno no influye en el otro." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prob4e-ind-por-que",
            question: "¿Por qué se multiplica?",
            steps: [
              { say: "Pensamos en la mitad de las veces que sale cara; de esas, una de cada seis sale 6." },
              { say: "Calculamos la sexta parte de la mitad.", tex: String.raw`\frac{1}{2} \cdot \frac{1}{6} = \frac{1}{12}` },
            ],
            result: { say: "Multiplicamos porque tienen que pasar las dos cosas." },
          },
          {
            id: "prob4e-ind-laplace",
            question: "¿Sale lo mismo con Laplace?",
            steps: [{ say: "Contamos: de los 12 resultados, solo «cara y 6» es favorable." }],
            result: { say: "Sí: 1 de 12.", tex: String.raw`\frac{1}{12}` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prob4e-ind-o",
            question: "¿Y cara o un 6?",
            steps: [{ say: "Sumamos y restamos la parte común.", tex: String.raw`\frac{1}{2} + \frac{1}{6} - \frac{1}{12} = \frac{6 + 2 - 1}{12} = \frac{7}{12}` }],
            result: { say: "7/12: «o» suma, «y» multiplica." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-probabilidad-sin-devolver",
    setId: "e4e-probabilidad",
    index: 7,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prob4e-sd-que-cambia",
            question: "¿Qué cambia por no devolver la bola?",
            steps: [{ say: "Vemos que en la segunda extracción hay una bola menos, y la urna depende de lo que salió primero." }],
            result: { say: "La segunda extracción depende de la primera." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prob4e-sd-primera",
            question: "¿Por qué 4/10?",
            steps: [{ say: "Contamos 4 blancas entre 4 + 6 = 10 bolas." }],
            result: { say: "Laplace en la primera extracción." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prob4e-sd-3-9",
            question: "¿Por qué 3/9?",
            steps: [{ say: "Quitamos la blanca que ya ha salido: quedan 3 blancas y 9 bolas en total." }],
            result: { say: "Una blanca menos y una bola menos." },
          },
          {
            id: "prob4e-sd-barra",
            question: "¿Qué significa la barra en P(B₂ | B₁)?",
            steps: [{ say: "Leemos la barra como «sabiendo que»: blanca en la segunda sabiendo que la primera fue blanca." }],
            result: { say: "Es una probabilidad condicionada." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prob4e-sd-simplificar",
            question: "¿Cómo se pasa de 12/90 a 2/15?",
            steps: [{ say: "Dividimos arriba y abajo entre 6.", tex: String.raw`\frac{12 : 6}{90 : 6} = \frac{2}{15}` }],
            result: { say: "Simplificando." },
          },
          {
            id: "prob4e-sd-devolviendo",
            question: "¿Y si devolviéramos la bola?",
            steps: [{ say: "Repetimos con la urna igual en las dos extracciones.", tex: String.raw`\frac{4}{10} \cdot \frac{4}{10} = \frac{16}{100} = 0{,}16` }],
            result: { say: "Saldría 0,16, algo más que 2/15, que es unos 0,133." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prob4e-sd-negras",
            question: "¿Y que las dos sean negras?",
            steps: [{ say: "Seguimos la rama de negras.", tex: String.raw`\frac{6}{10} \cdot \frac{5}{9} = \frac{30}{90} = \frac{1}{3}` }],
            result: { say: "1/3." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-probabilidad-al-menos",
    setId: "e4e-probabilidad",
    index: 8,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prob4e-am-que-es",
            question: "¿Qué significa «al menos una cara»?",
            steps: [{ say: "Leemos «al menos una» como una, dos o tres caras: vale todo salvo que no salga ninguna." }],
            result: { say: "Una o más caras." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prob4e-am-casos",
            question: "¿Cuántos casos tiene «al menos una cara»?",
            steps: [
              { say: "Escribimos los 8 resultados de tres monedas.", tex: String.raw`CCC,\ CCX,\ CXC,\ XCC,\ CXX,\ XCX,\ XXC,\ XXX` },
              { say: "Contamos: todos menos XXX tienen alguna cara, 7 en total." },
            ],
            result: { say: "Son 7 casos; el contrario es solo uno." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prob4e-am-cubo",
            question: "¿Por qué se eleva a 3?",
            steps: [{ say: "Multiplicamos la probabilidad de cruz de cada moneda.", tex: String.raw`\frac{1}{2} \cdot \frac{1}{2} \cdot \frac{1}{2} = \frac{1}{8}` }],
            result: { say: "Tres monedas independientes: un medio, tres veces." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prob4e-am-comprobar",
            question: "¿Sale lo mismo contando?",
            steps: [{ say: "Contamos 7 favorables de 8 resultados." }],
            result: { say: "Sí: 7/8.", tex: String.raw`\frac{7}{8}` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prob4e-am-diez",
            question: "¿Y con 10 monedas?",
            steps: [{ say: "Usamos el mismo truco: restamos de 1 la de diez cruces.", tex: String.raw`1 - \left(\frac{1}{2}\right)^{10} = 1 - \frac{1}{1\,024} = \frac{1\,023}{1\,024}` }],
            result: { say: "Casi seguro: el contrario ahorra contar muchísimos casos." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-probabilidad-dos-dados",
    setId: "e4e-probabilidad",
    index: 2,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pro4-dos-dados-1a",
            question: "¿Por qué 36?",
            steps: [
              { say: "Dibujamos una tabla de 6 filas y 6 columnas: cada casilla es un resultado." },
            ],
            result: { say: "36 casos igual de probables." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pro4-dos-dados-2a",
            question: "¿Cuántos dobles hay?",
            steps: [
              { say: "Contamos la diagonal de la tabla: 6 casillas." },
            ],
            result: { say: "6/36 = 1/6." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pro4-dos-dados-3a",
            question: "¿Por qué 11 y no 12?",
            steps: [
              { say: "Contamos la fila del 6 y la columna del 6: comparten la casilla 6-6." },
            ],
            result: { say: "6 + 6 − 1 = 11." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "pro4-dos-dados-4a",
            question: "¿Por qué el contrario?",
            steps: [
              { say: "Pensamos que si los dos números no son iguales, uno es mayor." },
            ],
            result: { say: "1 − 1/6 = 5/6." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-probabilidad-moneda",
    setId: "e4e-probabilidad",
    index: 5,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pro4-moneda-1a",
            question: "¿Por qué 8 casos?",
            steps: [
              { say: "Escribimos las secuencias: CCC, CCX, CXC, XCC, CXX, XCX, XXC, XXX." },
            ],
            result: { say: "Ocho, todas igual de probables." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pro4-moneda-2a",
            question: "¿No es un juego justo?",
            steps: [
              { say: "Comparamos: Elena gana en 2 casos y Matías en 6." },
            ],
            result: { say: "Matías tiene ventaja." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pro4-moneda-3a",
            question: "¿Por qué el contrario?",
            steps: [
              { say: "Vemos que siempre gana uno de los dos: sus probabilidades suman 1." },
            ],
            result: { say: "3/4." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-probabilidad-clase",
    setId: "e4e-probabilidad",
    index: 6,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pro4-clase-1a",
            question: "¿Por qué 11/29?",
            steps: [
              { say: "Quitamos el chico que ya hemos elegido: quedan 11 chicos entre 29 alumnos." },
            ],
            result: { say: "Experiencias dependientes." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pro4-clase-2a",
            question: "¿Cómo se simplifica?",
            steps: [
              { say: "Multiplicamos 18 · 17 = 306 y 30 · 29 = 870, y dividimos los dos entre 6." },
            ],
            result: { say: "51/145." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pro4-clase-3a",
            question: "¿Por qué restamos de 1?",
            steps: [
              { say: "Vemos que solo hay tres posibilidades: dos chicos, dos chicas o uno de cada." },
            ],
            result: { say: "72/145, casi la mitad." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-probabilidad-numero-121",
    setId: "e4e-probabilidad",
    index: 9,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pro4-numero-121-1a",
            question: "¿Por qué siempre 2/4?",
            steps: [
              { say: "Devolvemos la bola: la bolsa vuelve a tener dos unos y dos doses." },
            ],
            result: { say: "(1/2)³ = 1/8." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pro4-numero-121-2a",
            question: "¿Por qué 2/3 y luego 1/2?",
            steps: [
              { say: "Sacamos un 1: quedan tres bolas, dos de ellas con 2." },
              { say: "Sacamos un 2: quedan dos bolas, una con 1." },
            ],
            result: { say: "1/2 · 2/3 · 1/2 = 1/6." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-probabilidad-dado-bolsas",
    setId: "e4e-probabilidad",
    index: 10,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pro4-dado-bolsas-1a",
            question: "¿Por qué 4/6 para B?",
            steps: [
              { say: "Contamos las caras que llevan a B: 3, 4, 5 y 6." },
            ],
            result: { say: "2/3." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pro4-dado-bolsas-2a",
            question: "¿Y la rama de A?",
            steps: [
              { say: "Comprobamos que en A no hay rojas: esa rama aporta 0." },
            ],
            result: { say: "Solo cuenta B." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pro4-dado-bolsas-3a",
            question: "¿Por qué se multiplica?",
            steps: [
              { say: "Seguimos un camino del árbol: primero sale B y después sale roja." },
            ],
            result: { say: "Las dos cosas a la vez: producto." },
          },
        ],
      },
    ],
  },
];
