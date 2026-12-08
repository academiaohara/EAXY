import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º de ESO: dudas de alumno de cada ejercicio del cuaderno `e1e-figuras`
 * (`src/components/lesson/notebook/ejercicios/eso1/FigurasEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1E_FIGURAS: ExerciseDoubts[] = [
  /* 0 · El tercer ángulo: 50° y 75° → 55°. */
  {
    id: "e1e-figuras-tercer-angulo",
    setId: "e1e-figuras",
    index: 0,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fig1-tercer-180",
            question: "¿Por qué los ángulos de un triángulo suman 180°?",
            steps: [
              { say: "Recortamos las tres esquinas de un triángulo de papel." },
              { say: "Las juntamos una al lado de otra y vemos que forman una línea recta." },
            ],
            result: { say: "Una línea recta es un ángulo llano: 180°." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fig1-tercer-sumar",
            question: "¿Por qué sumamos primero?",
            steps: [
              { say: "Juntamos lo que ya conocemos.", tex: String.raw`50^\circ + 75^\circ = 125^\circ` },
              { say: "Así sabemos cuánto hemos gastado de los 180°." },
            ],
            result: { say: "Los dos ángulos conocidos ocupan 125°." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fig1-tercer-restar",
            question: "¿Por qué restamos de 180°?",
            steps: [
              { say: "Buscamos lo que falta para llegar a 180°." },
              { say: "Lo comprobamos sumando los tres.", tex: String.raw`50 + 75 + 55 = 180` },
            ],
            result: { say: "El tercer ángulo mide 55°." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "fig1-tercer-tipo",
            question: "¿Qué tipo de triángulo es?",
            steps: [
              { say: "Miramos los tres ángulos: 50°, 75° y 55°." },
              { say: "Vemos que todos son menores de 90°." },
            ],
            result: { say: "Es acutángulo: sus tres ángulos son agudos." },
          },
        ],
      },
    ],
  },

  /* 1 · Lados 5, 5 y 8 y un ángulo de 106°: isósceles y obtusángulo. */
  {
    id: "e1e-figuras-clasificar",
    setId: "e1e-figuras",
    index: 1,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fig1-clas-dos-formas",
            question: "¿Por qué se clasifica de dos formas?",
            steps: [
              { say: "Miramos los lados: si son iguales o distintos." },
              { say: "Miramos los ángulos: si hay alguno recto u obtuso." },
            ],
            result: { say: "Cada triángulo tiene un nombre por sus lados y otro por sus ángulos." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fig1-clas-lados",
            question: "¿Cuáles son los nombres por los lados?",
            steps: [
              { say: "Llamamos equilátero al que tiene los tres lados iguales." },
              { say: "Llamamos isósceles al que tiene dos iguales, y escaleno al que los tiene todos distintos." },
            ],
            result: { say: "Con 5, 5 y 8 hay dos iguales: isósceles." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fig1-clas-angulos",
            question: "¿Cuáles son los nombres por los ángulos?",
            steps: [
              { say: "Llamamos acutángulo al que tiene los tres ángulos agudos." },
              { say: "Llamamos rectángulo al que tiene uno recto, y obtusángulo al que tiene uno obtuso." },
            ],
            result: { say: "106° pasa de 90°: es obtusángulo." },
          },
          {
            id: "fig1-clas-otros-angulos",
            question: "¿Cuánto miden los otros dos ángulos?",
            steps: [
              { say: "Restamos 106° de 180°.", tex: String.raw`180^\circ - 106^\circ = 74^\circ` },
              { say: "Repartimos entre los dos ángulos iguales del isósceles.", tex: String.raw`74^\circ : 2 = 37^\circ` },
            ],
            result: { say: "Los otros dos miden 37° cada uno." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "fig1-clas-dos-obtusos",
            question: "¿Podría tener dos ángulos obtusos?",
            steps: [
              { say: "Sumamos dos ángulos de más de 90°: ya pasamos de 180°." },
              { say: "Vemos que no queda nada para el tercero." },
            ],
            result: { say: "No: un triángulo tiene como mucho un ángulo obtuso." },
          },
        ],
      },
    ],
  },

  /* 2 · Ángulos del pentágono: 540° y 108° si es regular. */
  {
    id: "e1e-figuras-pentagono",
    setId: "e1e-figuras",
    index: 2,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fig1-pent-regular",
            question: "¿Qué significa que sea regular?",
            steps: [
              { say: "Lo llamamos regular cuando tiene todos los lados iguales y todos los ángulos iguales." },
            ],
            result: { say: "Regular: lados iguales y ángulos iguales." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fig1-pent-tres-triangulos",
            question: "¿Por qué salen 3 triángulos?",
            steps: [
              { say: "Elegimos un vértice y trazamos diagonales a los vértices no vecinos: hay 2." },
              { say: "Contamos los trozos: 3 triángulos." },
              { say: "Lo vemos en general: siempre salen tantos triángulos como lados menos 2.", tex: String.raw`5 - 2 = 3` },
            ],
            result: { say: "Un pentágono se parte en 3 triángulos desde un vértice." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fig1-pent-multiplicar",
            question: "¿Por qué multiplicamos por 180°?",
            steps: [
              { say: "Vemos que los ángulos de los 3 triángulos forman juntos los ángulos del pentágono." },
              { say: "Sumamos 180° por cada triángulo.", tex: String.raw`3 \cdot 180^\circ = 540^\circ` },
            ],
            result: { say: "Los ángulos del pentágono suman 540°." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fig1-pent-repartir",
            question: "¿Por qué dividimos entre 5?",
            steps: [
              { say: "Tenemos 5 ángulos iguales que suman 540°." },
              { say: "Repartimos a partes iguales.", tex: String.raw`540 : 5 = 108` },
            ],
            result: { say: "Cada ángulo mide 108°." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "fig1-pent-no-regular",
            question: "¿Y si no fuera regular?",
            steps: [
              { say: "Vemos que los ángulos seguirían sumando 540°." },
              { say: "Pero ya no podríamos repartir a partes iguales: cada uno mediría distinto." },
            ],
            result: { say: "La suma es la misma en cualquier pentágono; el 108° solo vale si es regular." },
          },
        ],
      },
    ],
  },

  /* 3 · Circunferencia de radio 4: diámetro 8, longitud 25,12. */
  {
    id: "e1e-figuras-circunferencia",
    setId: "e1e-figuras",
    index: 3,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fig1-circ-radio",
            question: "¿Qué es el radio?",
            steps: [
              { say: "Medimos desde el centro hasta cualquier punto de la circunferencia." },
              { say: "Vemos que siempre da lo mismo: 4 cm." },
            ],
            result: { say: "El radio es la distancia del centro a la circunferencia." },
          },
          {
            id: "fig1-circ-pi",
            question: "¿Qué es π?",
            steps: [
              { say: "Medimos la longitud de cualquier circunferencia y la dividimos entre su diámetro." },
              { say: "Nos sale siempre el mismo número: un poco más de 3." },
            ],
            result: { say: "π ≈ 3,14 es las veces que cabe el diámetro en la circunferencia." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fig1-circ-diametro",
            question: "¿Por qué el diámetro son dos radios?",
            steps: [
              { say: "Trazamos un segmento que cruza la circunferencia pasando por el centro." },
              { say: "Vemos que va del borde al centro y del centro al otro borde: dos radios." },
            ],
            result: { say: "Diámetro = 2 · radio = 8 cm." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fig1-circ-longitud",
            question: "¿Cómo sale 25,12?",
            steps: [
              { say: "Multiplicamos 2 por 4.", tex: String.raw`2 \cdot 4 = 8` },
              { say: "Multiplicamos por 3,14.", tex: String.raw`8 \cdot 3{,}14 = 25{,}12` },
            ],
            result: { say: "La longitud es 25,12 cm." },
          },
          {
            id: "fig1-circ-longitud-que-es",
            question: "¿Qué es la longitud de la circunferencia?",
            steps: [
              { say: "Imaginamos un hilo que rodea la circunferencia." },
              { say: "Lo estiramos y medimos: eso es la longitud, el perímetro del círculo." },
            ],
            result: { say: "Es lo que mide el borde, dando una vuelta entera." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "fig1-circ-tres-veces",
            question: "¿Por qué es poco más de tres veces el diámetro?",
            steps: [
              { say: "Dividimos la longitud entre el diámetro.", tex: String.raw`25{,}12 : 8 = 3{,}14` },
            ],
            result: { say: "Justo π veces: un poco más de 3." },
          },
        ],
      },
    ],
  },

  /* 4 · Trapecio isósceles con 65° en la base mayor: 65°, 115°, 115°. */
  {
    id: "e1e-figuras-trapecio",
    setId: "e1e-figuras",
    index: 4,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fig1-trap-que-es",
            question: "¿Qué es un trapecio isósceles?",
            steps: [
              { say: "Reconocemos un trapecio porque tiene dos lados paralelos, las bases, y dos que no lo son." },
              { say: "Lo llamamos isósceles porque esos dos lados no paralelos miden lo mismo." },
            ],
            result: { say: "Es un trapecio simétrico, como una mesa vista de frente." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fig1-trap-simetrico",
            question: "¿Por qué el otro ángulo de abajo también mide 65°?",
            steps: [
              { say: "Doblamos el trapecio por la mitad: las dos partes coinciden." },
              { say: "Vemos que los dos ángulos de abajo quedan uno encima del otro." },
            ],
            result: { say: "En el isósceles, los ángulos de la misma base son iguales." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fig1-trap-360",
            question: "¿Por qué los cuatro ángulos suman 360°?",
            steps: [
              { say: "Trazamos una diagonal: el cuadrilátero queda partido en 2 triángulos." },
              { say: "Sumamos lo de los dos triángulos.", tex: String.raw`2 \cdot 180^\circ = 360^\circ` },
            ],
            result: { say: "Cualquier cuadrilátero suma 360°." },
          },
          {
            id: "fig1-trap-restar",
            question: "¿Cómo sale 230°?",
            steps: [
              { say: "Restamos los dos ángulos de abajo.", tex: String.raw`360 - 65 - 65 = 360 - 130 = 230` },
            ],
            result: { say: "Los dos de arriba suman 230°." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fig1-trap-repartir",
            question: "¿Por qué dividimos entre 2?",
            steps: [
              { say: "Vemos que los dos ángulos de arriba también son iguales, por la simetría." },
              { say: "Repartimos los 230°.", tex: String.raw`230 : 2 = 115` },
            ],
            result: { say: "Cada ángulo de arriba mide 115°." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "fig1-trap-180",
            question: "¿Por qué 65° + 115° da justo 180°?",
            steps: [
              { say: "Miramos un lado no paralelo: une las dos bases, que son paralelas." },
              { say: "Vemos que los ángulos de ese lado son como los de una secante con dos paralelas: suplementarios." },
            ],
            result: { say: "En un trapecio, los dos ángulos de un mismo lado suman 180°." },
          },
        ],
      },
    ],
  },

  /* 5 · Hexágono regular de lado 5: ángulo central 60°, perímetro 30 cm. */
  {
    id: "e1e-figuras-hexagono",
    setId: "e1e-figuras",
    index: 5,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fig1-hex-central",
            question: "¿Qué es el ángulo central?",
            steps: [
              { say: "Unimos el centro con dos vértices seguidos." },
              { say: "Medimos el ángulo que forman esas dos líneas en el centro." },
            ],
            result: { say: "Es el ángulo con vértice en el centro que abarca un lado." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fig1-hex-360",
            question: "¿Por qué dividimos 360 entre 6?",
            steps: [
              { say: "Damos una vuelta entera alrededor del centro: 360°." },
              { say: "La repartimos en 6 ángulos iguales, uno por lado.", tex: String.raw`360 : 6 = 60` },
            ],
            result: { say: "El ángulo central mide 60°." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fig1-hex-equilatero",
            question: "¿Por qué el radio mide lo mismo que el lado?",
            steps: [
              { say: "Vemos que cada triángulo desde el centro tiene sus tres ángulos de 60°." },
              { say: "Usamos que con los tres ángulos iguales, los tres lados son iguales." },
            ],
            result: { say: "En el hexágono regular, el radio es igual al lado: 5 cm." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fig1-hex-perimetro",
            question: "¿Qué es el perímetro?",
            steps: [
              { say: "Sumamos lo que miden todos los lados." },
              { say: "Como son 6 iguales, multiplicamos.", tex: String.raw`6 \cdot 5 = 30` },
            ],
            result: { say: "El perímetro es 30 cm." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "fig1-hex-compas",
            question: "¿Para qué sirve saber que el radio es igual al lado?",
            steps: [
              { say: "Abrimos el compás 5 cm y trazamos una circunferencia." },
              { say: "Marcamos con la misma abertura seis veces sobre ella: nos salen los vértices." },
            ],
            result: { say: "Así se dibuja un hexágono regular solo con compás." },
          },
        ],
      },
    ],
  },
];
