import type { ExerciseDoubts } from "../doubts";

/**
 * 3.º ESO: dudas de alumno de cada ejercicio del cuaderno `e3e-cuerpos`
 * (`src/components/lesson/notebook/ejercicios/eso3/CuerposEjercicios.tsx`). Una entrada por ejercicio, con `index`
 * desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E3E_CUERPOS: ExerciseDoubts[] = [
  {
    id: "e3e-cuerpos-octaedro",
    setId: "e3e-cuerpos",
    index: 0,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "cue3-oct-que-es",
            question: "¿Cómo es un octaedro?",
            steps: [
              { say: "Imaginamos dos pirámides de base cuadrada pegadas por la base." },
              { say: "Vemos que todas sus caras son triángulos equiláteros iguales: por eso es regular." },
            ],
            result: { say: "Un octaedro son dos pirámides cuadradas unidas por la base: 8 caras triangulares." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "cue3-oct-caras",
            question: "¿Por qué cuatro arriba y cuatro abajo?",
            steps: [{ say: "Contamos las caras de cada pirámide: una por cada lado del cuadrado de la base, 4." }],
            result: { say: "4 caras por pirámide, dos pirámides: 8.", tex: String.raw`4 + 4 = 8` },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "cue3-oct-ecuador",
            question: "¿Qué es el ecuador del octaedro?",
            steps: [{ say: "Llamamos ecuador al cuadrado donde se unen las dos pirámides: tiene 4 vértices y 4 aristas." }],
            result: { say: "Es la base común de las dos pirámides." },
          },
          {
            id: "cue3-oct-no-repetir",
            question: "¿No estoy contando aristas dos veces?",
            steps: [
              { say: "Separamos las aristas en tres grupos que no se pisan: las que suben al vértice de arriba, las que bajan al de abajo y las del cuadrado." },
              { say: "Sumamos.", tex: String.raw`4 + 4 + 4 = 12` },
            ],
            result: { say: "Cada arista está en un solo grupo: no se repite ninguna." },
          },
          {
            id: "cue3-oct-truco-aristas",
            question: "¿Hay un truco para contar aristas?",
            steps: [
              { say: "Contamos los lados de todas las caras: 8 triángulos de 3 lados.", tex: String.raw`8 \cdot 3 = 24` },
              { say: "Dividimos entre 2, porque cada arista la comparten dos caras.", tex: String.raw`24 : 2 = 12` },
            ],
            result: { say: "Lados de todas las caras entre dos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "cue3-oct-euler",
            question: "¿Qué dice la fórmula de Euler?",
            steps: [
              { say: "Sumamos caras y vértices, y comparamos con las aristas más 2." },
              { say: "Comprobamos con un cubo, que ya conocemos.", tex: String.raw`6 + 8 = 12 + 2` },
            ],
            result: { say: "En todo poliedro convexo, caras más vértices es igual a aristas más 2." },
          },
          {
            id: "cue3-oct-para-que",
            question: "¿Para qué sirve la fórmula?",
            steps: [{ say: "La usamos para comprobar un recuento o para sacar un dato que falta: si sabemos dos, despejamos el tercero." }],
            result: { say: "Sirve de comprobación y para calcular el dato que falta." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "cue3-oct-cubo",
            question: "¿Tiene algo que ver con el cubo?",
            steps: [{ say: "Comparamos: el cubo tiene 6 caras y 8 vértices; el octaedro, 8 caras y 6 vértices. Los dos tienen 12 aristas." }],
            result: { say: "Sí: intercambian caras y vértices. Se llaman poliedros duales." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-cuerpos-prisma",
    setId: "e3e-cuerpos",
    index: 1,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "cue3-pri-apotema",
            question: "¿Qué es la apotema de la base?",
            steps: [{ say: "Trazamos la distancia del centro del hexágono al punto medio de un lado: esa es la apotema." }],
            result: { say: "La apotema va del centro al centro de un lado, perpendicular a él." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "cue3-pri-lateral",
            question: "¿Por qué seis rectángulos?",
            steps: [
              { say: "Contamos las caras laterales: una por cada lado del hexágono, 6." },
              { say: "Vemos que cada una mide de ancho la arista de la base, 4, y de alto la altura, 10." },
            ],
            result: { say: "6 rectángulos de 4 por 10.", tex: String.raw`6 \cdot 40 = 240` },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "cue3-pri-24",
            question: "¿De dónde sale el 24?",
            steps: [{ say: "Calculamos el perímetro del hexágono: 6 lados de 4.", tex: String.raw`6 \cdot 4 = 24` }],
            result: { say: "24 es el perímetro de la base." },
          },
          {
            id: "cue3-pri-formula",
            question: "¿Por qué perímetro por apotema entre dos?",
            steps: [
              { say: "Partimos el hexágono en 6 triángulos desde el centro: cada uno tiene de base un lado y de altura la apotema." },
              { say: "Sumamos sus áreas: 6 veces lado por apotema entre dos, que es perímetro por apotema entre dos." },
            ],
            result: { say: "Es la suma de las áreas de los 6 triángulos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "cue3-pri-dos-bases",
            question: "¿Por qué se multiplica la base por 2?",
            steps: [{ say: "Contamos las bases del prisma: una arriba y otra abajo." }],
            result: { say: "Un prisma tiene dos bases iguales.", tex: String.raw`2 \cdot 41{,}52 = 83{,}04` },
          },
          {
            id: "cue3-pri-unidades",
            question: "¿En qué unidades va el resultado?",
            steps: [{ say: "Multiplicamos centímetros por centímetros: el área va en centímetros cuadrados." }],
            result: { say: "En cm²." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "cue3-pri-volumen",
            question: "¿Y el volumen?",
            steps: [{ say: "Multiplicamos el área de la base por la altura.", tex: String.raw`41{,}52 \cdot 10 = 415{,}2` }],
            result: { say: "Unos 415,2 cm³." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-cuerpos-tronco-cono",
    setId: "e3e-cuerpos",
    index: 2,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "cue3-tro-que-es",
            question: "¿Qué es un tronco de cono?",
            steps: [{ say: "Cortamos un cono con un plano paralelo a la base y quitamos la punta: lo que queda es el tronco." }],
            result: { say: "Un cono sin la punta: dos bases circulares de distinto tamaño." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "cue3-tro-generatriz",
            question: "¿Qué es la generatriz?",
            steps: [{ say: "Llamamos generatriz al lado inclinado del tronco: va del borde de una base al borde de la otra." }],
            result: { say: "Es la longitud del lado inclinado." },
          },
          {
            id: "cue3-tro-diferencia",
            question: "¿Por qué uno de los catetos es 5 − 2?",
            steps: [
              { say: "Cortamos el tronco por la mitad: vemos un trapecio." },
              { say: "Bajamos una vertical desde el borde de arriba: el triángulo que sale tiene de base lo que sobresale el radio grande.", tex: String.raw`5 - 2 = 3` },
            ],
            result: { say: "La base del triángulo es la diferencia de radios, 3." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "cue3-tro-lateral",
            question: "¿De dónde sale π(R + r)g?",
            steps: [
              { say: "Desenrollamos la superficie lateral: sale una corona circular que se parece a un trapecio." },
              { say: "Calculamos como en un trapecio: la media de las dos circunferencias por la generatriz.", tex: String.raw`\frac{2\pi R + 2\pi r}{2} \cdot g = \pi\,(R + r)\,g` },
            ],
            result: { say: "Es como el área de un trapecio con las dos circunferencias como bases." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "cue3-tro-bases",
            question: "¿Por qué 25π y 4π?",
            steps: [{ say: "Calculamos el área de cada círculo con su radio.", tex: String.raw`\pi \cdot 5^2 = 25\pi \qquad \pi \cdot 2^2 = 4\pi` }],
            result: { say: "Las bases son distintas, así que cada una tiene su área.", tex: String.raw`25\pi + 4\pi = 29\pi` },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "cue3-tro-pi",
            question: "¿Por qué se deja en π hasta el final?",
            steps: [
              { say: "Sumamos con π como si fuera una letra.", tex: String.raw`35\pi + 29\pi = 64\pi` },
              { say: "Multiplicamos por 3,14159… solo al final, para redondear una sola vez.", tex: String.raw`64 \cdot 3{,}14159 \approx 201{,}06` },
            ],
            result: { say: "Así las cuentas son más fáciles y el resultado más exacto." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "cue3-tro-comprobar",
            question: "¿Es razonable el resultado?",
            steps: [{ say: "Comparamos con un cilindro de radio 5 y altura 4: tendría 50π + 40π = 90π, más que el tronco." }],
            result: { say: "Sí: el tronco es más estrecho por arriba, así que tiene menos área." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-cuerpos-cono",
    setId: "e3e-cuerpos",
    index: 3,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "cue3-cono-volumen",
            question: "¿Qué mide el volumen?",
            steps: [{ say: "Medimos cuánto cabe dentro del cucurucho: el espacio que ocupa." }],
            result: { say: "El volumen es la capacidad, en cm³." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "cue3-cono-tercio",
            question: "¿Por qué un tercio del cilindro?",
            steps: [
              { say: "Llenamos un cono de agua y lo vaciamos en un cilindro de la misma base y altura." },
              { say: "Vemos que hacen falta tres conos para llenarlo." },
            ],
            result: { say: "Un cono cabe tres veces en su cilindro." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "cue3-cono-9",
            question: "¿De dónde sale el 9?",
            steps: [{ say: "Elevamos el radio al cuadrado.", tex: String.raw`3^2 = 9` }],
            result: { say: "Es r²." },
          },
          {
            id: "cue3-cono-simplificar",
            question: "¿Cómo se simplifica?",
            steps: [{ say: "Dividimos el 9 entre el 3 de abajo antes de multiplicar.", tex: String.raw`\frac{9 \cdot 8}{3} = 3 \cdot 8 = 24` }],
            result: { say: "Queda 24π." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "cue3-cono-redondear",
            question: "¿Cómo se redondea a centésimas?",
            steps: [
              { say: "Multiplicamos por π.", tex: String.raw`24 \cdot 3{,}14159 = 75{,}398\ldots` },
              { say: "Miramos la tercera cifra decimal, un 8: como es 5 o más, subimos la segunda." },
            ],
            result: { say: "Queda 75,40." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "cue3-cono-ml",
            question: "¿Cuánto helado cabe en mililitros?",
            steps: [{ say: "Recordamos que 1 cm³ es 1 ml." }],
            result: { say: "Unos 75 ml." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-cuerpos-esfera",
    setId: "e3e-cuerpos",
    index: 4,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "cue3-esf-diferencia",
            question: "¿Qué diferencia hay entre superficie y volumen?",
            steps: [{ say: "Pensamos en un balón: la superficie es el cuero que lo forra y el volumen, el aire de dentro." }],
            result: { say: "Superficie en cm², volumen en cm³." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "cue3-esf-circulo-maximo",
            question: "¿Qué es un círculo máximo?",
            steps: [{ say: "Cortamos la esfera justo por el centro: el círculo que sale tiene el mismo radio que la esfera." }],
            result: { say: "Su área es πr², y la esfera mide 4 de esos.", tex: String.raw`4 \cdot 36\pi = 144\pi` },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "cue3-esf-216",
            question: "¿Por qué el radio al cubo es 216?",
            steps: [{ say: "Multiplicamos 6 tres veces.", tex: String.raw`6 \cdot 6 \cdot 6 = 36 \cdot 6 = 216` }],
            result: { say: "6³ = 216." },
          },
          {
            id: "cue3-esf-cuadrado-cubo",
            question: "¿Por qué en la superficie es r² y en el volumen r³?",
            steps: [{ say: "Vemos que las áreas siempre llevan dos longitudes multiplicadas, y los volúmenes, tres." }],
            result: { say: "Área: al cuadrado. Volumen: al cubo." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "cue3-esf-calc",
            question: "¿Cómo lo hago en la calculadora?",
            steps: [{ say: "Multiplicamos 288 por la tecla π.", tex: String.raw`288 \cdot \pi \approx 904{,}78` }],
            result: { say: "Unos 904,78 cm³." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "cue3-esf-doble",
            question: "¿Y si el radio fuera el doble?",
            steps: [{ say: "Multiplicamos el radio por 2: la superficie se multiplica por 4 y el volumen por 8." }],
            result: { say: "Doble de radio: 4 veces la superficie y 8 veces el volumen." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-cuerpos-husos",
    setId: "e3e-cuerpos",
    index: 5,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "cue3-hus-que-es",
            question: "¿Qué es un huso horario?",
            steps: [{ say: "Dividimos la Tierra en 24 gajos de polo a polo; dentro de cada uno usamos la misma hora." }],
            result: { say: "Una franja de la Tierra con la misma hora oficial." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "cue3-hus-24",
            question: "¿Por qué 24 husos?",
            steps: [{ say: "Contamos las horas que tarda la Tierra en dar una vuelta: 24. Una hora por huso." }],
            result: { say: "Un huso por cada hora del día." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "cue3-hus-longitud",
            question: "¿Qué es la longitud oeste?",
            steps: [{ say: "Medimos los grados desde el meridiano de Greenwich: hacia el este o hacia el oeste." }],
            result: { say: "75° oeste es 75 grados a la izquierda de Greenwich en el mapa." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "cue3-hus-restar-negativo",
            question: "¿Por qué (+1) − (−5) da 6?",
            steps: [
              { say: "Restamos un negativo: es lo mismo que sumar.", tex: String.raw`1 + 5 = 6` },
              { say: "Lo vemos en una recta: de −5 a +1 hay 6 pasos." },
            ],
            result: { say: "Entre los dos husos hay 6." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "cue3-hus-restar-sumar",
            question: "¿Cómo sé si sumar o restar horas?",
            steps: [{ say: "Pensamos que el sol sale por el este: allí amanece antes. Si vamos al oeste, es más temprano y restamos." }],
            result: { say: "Hacia el oeste se restan horas; hacia el este, se suman." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "cue3-hus-ejemplo",
            question: "¿Qué ciudad podría ser?",
            steps: [{ say: "Buscamos ciudades cerca de 75° oeste: por ejemplo, Nueva York o Bogotá." }],
            result: { say: "Cuando en Madrid es mediodía, allí son las 6 de la mañana." },
          },
        ],
      },
    ],
  },
];
