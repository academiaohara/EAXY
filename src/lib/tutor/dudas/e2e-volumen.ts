import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º ESO: dudas de alumno de cada ejercicio del cuaderno `e2e-volumen`
 * (`src/components/lesson/notebook/ejercicios/eso2/VolumenEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2E_VOLUMEN: ExerciseDoubts[] = [
  {
    id: "e2e-volumen-unidades",
    setId: "e2e-volumen",
    index: 0,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "vol2e-uni-que-es",
            question: "¿Qué es un metro cúbico?",
            steps: [{ say: "Imaginamos un cubo de 1 metro de largo, de ancho y de alto: lo que cabe dentro es 1 m³." }],
            result: { say: "Es una unidad de volumen." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "vol2e-uni-1000",
            question: "¿Por qué 1 000 y no 10?",
            steps: [
              { say: "Contamos los cubitos de 1 dm que caben en el fondo: 10 por 10, 100." },
              { say: "Apilamos 10 pisos.", tex: String.raw`100 \cdot 10 = 1\,000` },
            ],
            result: { say: "Tres dimensiones: 10 · 10 · 10." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "vol2e-uni-coma",
            question: "¿Cómo se multiplica 2,5 por 1 000?",
            steps: [{ say: "Movemos la coma tres lugares a la derecha y rellenamos con ceros." }],
            result: { say: "2 500." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "vol2e-uni-litro",
            question: "¿Por qué un dm³ es un litro?",
            steps: [{ say: "Llenamos de agua un cubo de 10 cm de lado: cabe justo un litro." }],
            result: { say: "Es la equivalencia entre volumen y capacidad." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "vol2e-uni-m3-l",
            question: "¿Cuántos litros es 1 m³?",
            steps: [{ say: "Multiplicamos por 1 000: 1 m³ son 1 000 dm³." }],
            result: { say: "1 000 L." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-volumen-ortoedro",
    setId: "e2e-volumen",
    index: 1,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "vol2e-ort-que-es",
            question: "¿Qué es un ortoedro?",
            steps: [{ say: "Pensamos en una caja de zapatos: seis caras rectangulares." }],
            result: { say: "Es un prisma de caras rectangulares." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "vol2e-ort-suelo",
            question: "¿Por qué 8 por 5?",
            steps: [{ say: "Colocamos los cubitos en el fondo: 8 filas de 5." }],
            result: { say: "40 cubitos en el primer piso." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "vol2e-ort-pisos",
            question: "¿Por qué se multiplica por 3?",
            steps: [{ say: "Apilamos 3 pisos de 40 cubitos, uno por cada centímetro de altura." }],
            result: { say: "120 cm³." },
          },
          {
            id: "vol2e-ort-orden",
            question: "¿Importa el orden de las medidas?",
            steps: [{ say: "Multiplicamos en otro orden.", tex: String.raw`3 \cdot 8 \cdot 5 = 120` }],
            result: { say: "No: sale lo mismo." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "vol2e-ort-ml",
            question: "¿Cuánta agua cabe?",
            steps: [{ say: "Recordamos que 1 cm³ es 1 mL." }],
            result: { say: "120 mL." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-volumen-cilindro",
    setId: "e2e-volumen",
    index: 2,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "vol2e-cil-como-prisma",
            question: "¿Por qué el cilindro se calcula como un prisma?",
            steps: [{ say: "Vemos que también tiene dos bases iguales y paralelas: apilamos círculos en vez de rectángulos." }],
            result: { say: "Área de la base por altura." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "vol2e-cil-base",
            question: "¿Por qué π por 5 al cuadrado?",
            steps: [{ say: "Usamos la fórmula del área del círculo con radio 5." }],
            result: { say: "25π cm²." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "vol2e-cil-pi",
            question: "¿Cómo se pasa de 300π a 942,48?",
            steps: [{ say: "Multiplicamos 300 por 3,14159…", tex: String.raw`300 \cdot 3{,}14159 \approx 942{,}48` }],
            result: { say: "Unos 942,48 cm³." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "vol2e-cil-litro",
            question: "¿Por qué un litro son 1 000 cm³?",
            steps: [{ say: "Recordamos que 1 L es 1 dm³, y 1 dm³ son 1 000 cm³." }],
            result: { say: "942 es menos que 1 000: no cabe." },
          },
          {
            id: "vol2e-cil-altura",
            question: "¿Qué altura haría falta para que cupiera un litro?",
            steps: [{ say: "Dividimos 1 000 entre el área de la base.", tex: String.raw`1\,000 : 25\pi \approx 12{,}73` }],
            result: { say: "Unos 12,73 cm." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "vol2e-cil-ml",
            question: "¿Cuánto cabe en mililitros?",
            steps: [{ say: "Pasamos: 1 cm³ es 1 mL." }],
            result: { say: "Unos 942 mL." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-volumen-piramide",
    setId: "e2e-volumen",
    index: 3,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "vol2e-pir-altura",
            question: "¿Qué es la altura de la pirámide?",
            steps: [{ say: "Medimos desde la punta hasta la base en línea recta vertical, no por la cara." }],
            result: { say: "Es la distancia de la punta a la base." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "vol2e-pir-base",
            question: "¿Por qué 6 al cuadrado?",
            steps: [{ say: "Calculamos el área de un cuadrado: lado por lado." }],
            result: { say: "36 cm²." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "vol2e-pir-tercio",
            question: "¿Por qué se divide entre 3?",
            steps: [{ say: "Llenamos el prisma de la misma base y altura con pirámides: caben 3." }],
            result: { say: "La pirámide es un tercio del prisma." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "vol2e-pir-cuenta",
            question: "¿Cómo sale 120?",
            steps: [{ say: "Multiplicamos 36 por 10 y dividimos entre 3.", tex: String.raw`360 : 3 = 120` }],
            result: { say: "120 cm³." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "vol2e-pir-prisma",
            question: "¿Y el prisma de la misma base y altura?",
            steps: [{ say: "Multiplicamos la base por la altura sin dividir.", tex: String.raw`36 \cdot 10 = 360` }],
            result: { say: "360 cm³: el triple." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-volumen-esfera",
    setId: "e2e-volumen",
    index: 4,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "vol2e-esf-radio",
            question: "¿Qué es el radio de la pelota?",
            steps: [{ say: "Medimos del centro de la pelota hasta la superficie: la mitad del diámetro." }],
            result: { say: "3 cm; la pelota mide 6 cm de ancho." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "vol2e-esf-formula",
            question: "¿De dónde sale la fórmula?",
            steps: [{ say: "La tomamos como conocida: se demuestra en cursos superiores." }],
            result: { say: "Cuatro tercios de π por el radio al cubo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "vol2e-esf-27",
            question: "¿Por qué el radio al cubo es 27?",
            steps: [{ say: "Multiplicamos 3 tres veces.", tex: String.raw`3 \cdot 3 \cdot 3 = 27` }],
            result: { say: "3³ = 27." },
          },
          {
            id: "vol2e-esf-36",
            question: "¿Cómo sale 36?",
            steps: [{ say: "Dividimos 27 entre 3 y multiplicamos por 4.", tex: String.raw`27 : 3 = 9 \qquad 9 \cdot 4 = 36` }],
            result: { say: "36π." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "vol2e-esf-redondeo",
            question: "¿Cómo se redondea?",
            steps: [{ say: "Calculamos 36 por π: 113,097… La tercera cifra decimal es 7, así que subimos." }],
            result: { say: "113,10 cm³." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "vol2e-esf-caja",
            question: "¿Cabe en una caja de 6 cm de lado?",
            steps: [{ say: "Calculamos el volumen de la caja.", tex: String.raw`6^3 = 216` }],
            result: { say: "Sí, y la pelota ocupa algo más de la mitad de la caja." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-volumen-piscina",
    setId: "e2e-volumen",
    index: 5,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "vol2e-pis-80",
            question: "¿Por qué se llena solo hasta el 80 %?",
            steps: [{ say: "Pensamos en una piscina de verdad: no se llena hasta el borde para que no rebose." }],
            result: { say: "Hay que tomar el 80 % del volumen total." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "vol2e-pis-volumen",
            question: "¿Cómo sale 60?",
            steps: [{ say: "Multiplicamos largo por ancho: 40. Luego por la profundidad.", tex: String.raw`40 \cdot 1{,}5 = 60` }],
            result: { say: "60 m³." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "vol2e-pis-08",
            question: "¿Por qué 0,80?",
            steps: [{ say: "Escribimos el 80 % como decimal: 80 entre 100." }],
            result: { say: "0,80 · 60 = 48 m³." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "vol2e-pis-litros",
            question: "¿Por qué 48 m³ son 48 000 L?",
            steps: [{ say: "Pasamos de m³ a dm³ multiplicando por 1 000, y cada dm³ es un litro." }],
            result: { say: "48 000 L." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "vol2e-pis-altura",
            question: "¿A qué altura llega el agua?",
            steps: [{ say: "Calculamos el 80 % de la profundidad.", tex: String.raw`0{,}80 \cdot 1{,}5 = 1{,}2` }],
            result: { say: "A 1,2 m." },
          },
        ],
      },
    ],
  },
];
