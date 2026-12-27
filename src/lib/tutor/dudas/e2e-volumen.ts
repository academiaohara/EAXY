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
    index: 4,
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
    index: 5,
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
    index: 7,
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
    index: 8,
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
  {
    id: "e2e-volumen-botellas",
    setId: "e2e-volumen",
    index: 2,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "vol2-bot-mil",
            question: "¿Por qué por 1 000 y no por 10?",
            steps: [
              { say: "Pensamos en un cubo de 1 dam de lado: cada lado mide 10 m." },
              { say: "Contamos los cubitos de 1 m: 10 · 10 · 10 = 1 000." },
            ],
            result: { say: "En volumen, cada escalón es por 1 000." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "vol2-bot-litro",
            question: "¿Por qué un decímetro cúbico es un litro?",
            steps: [
              { say: "Definimos el litro así: lo que cabe en un cubo de 1 dm de lado." },
            ],
            result: { say: "1 dm³ = 1 L; por eso 1 m³ = 1 000 L." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "vol2-bot-075",
            question: "¿Por qué dividimos entre 0,75?",
            steps: [
              { say: "Escribimos 3/4 de litro como 0,75 L." },
              { say: "Contamos cuántas veces cabe 0,75 en 450 000: eso es dividir." },
            ],
            result: { say: "Salen 600 000 botellas." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-volumen-prisma",
    setId: "e2e-volumen",
    index: 3,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "vol2-pri-catetos",
            question: "¿Por qué los catetos sirven de base y altura?",
            steps: [
              { say: "Vemos que los dos catetos forman el ángulo recto: uno es perpendicular al otro." },
            ],
            result: { say: "Área = cateto · cateto / 2." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "vol2-pri-unidad",
            question: "¿Qué pasa si no cambio la unidad?",
            steps: [
              { say: "Multiplicamos 90 · 2 = 180 y nos sale un número sin sentido: mezcla cm² con dm." },
            ],
            result: { say: "Todas las medidas tienen que ir en la misma unidad." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "vol2-pri-formula",
            question: "¿Por qué base por altura?",
            steps: [
              { say: "Apilamos capas iguales a la base, de 1 cm de grosor." },
              { say: "Ponemos 20 capas de 90 cm³ cada una." },
            ],
            result: { say: "V = 90 · 20 = 1 800 cm³." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-volumen-cono",
    setId: "e2e-volumen",
    index: 6,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "vol2-con-trampa",
            question: "¿Qué pasa si no me doy cuenta?",
            steps: [
              { say: "Usamos 6 y 15 tal cual: nos sale 180 pi, un número que no está ni en dm³ ni en cm³." },
            ],
            result: { say: "Antes de operar, comprobamos que todo está en la misma unidad." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "vol2-con-cuadrado",
            question: "¿Por qué 60 al cuadrado?",
            steps: [
              { say: "Calculamos el área del círculo: pi por el radio al cuadrado." },
              { say: "Multiplicamos 60 · 60 = 3 600." },
            ],
            result: { say: "La base mide 3 600 pi cm²." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "vol2-con-tercio",
            question: "¿Por qué entre 3?",
            steps: [
              { say: "Llenamos el cono de agua y lo vaciamos en un cilindro de igual base y altura." },
              { say: "Necesitamos 3 conos para llenar el cilindro." },
            ],
            result: { say: "V cono = área de la base · altura / 3." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-volumen-arquimedes",
    setId: "e2e-volumen",
    index: 9,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "vol2-arq-pi",
            question: "¿Por qué dejamos pi sin calcular?",
            steps: [
              { say: "Vamos a comparar y sumar volúmenes: con pi en letra las cuentas salen exactas." },
            ],
            result: { say: "Redondear al principio estropearía la comprobación." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "vol2-arq-cubo",
            question: "¿Por qué ahora el radio va al cubo?",
            steps: [
              { say: "Usamos la fórmula de la esfera: cuatro tercios de pi por el radio al cubo." },
              { say: "Calculamos 10³ = 1 000 y multiplicamos por 4: 4 000." },
            ],
            result: { say: "La esfera mide 4 000 pi / 3 cm³." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "vol2-arq-cono",
            question: "¿Por qué es un tercio del cilindro?",
            steps: [
              { say: "Comparamos sus fórmulas: el cono tiene la misma base y altura, y se divide entre 3." },
            ],
            result: { say: "2 000 pi / 3." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "vol2-arq-fracciones",
            question: "¿Cómo sumo esas fracciones?",
            steps: [
              { say: "Vemos que tienen el mismo denominador: sumamos los numeradores." },
              { say: "Dividimos 6 000 entre 3: 2 000." },
            ],
            result: { say: "La suma es 2 000 pi, igual que el cilindro." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-volumen-canicas",
    setId: "e2e-volumen",
    index: 10,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "vol2-can-radio",
            question: "¿Por qué 4,5?",
            steps: [
              { say: "Nos dan el diámetro, 9 cm; dividimos entre 2 para tener el radio." },
            ],
            result: { say: "El radio del vaso es 4,5 cm." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "vol2-can-hueco",
            question: "¿Por qué nos fijamos en la mitad vacía?",
            steps: [
              { say: "Al echar las canicas, vemos que el agua sube tanto como el volumen que ocupan." },
              { say: "Comprobamos si ese volumen cabe en la parte vacía: si no cabe, se derrama." },
            ],
            result: { say: "El hueco libre es la mitad del vaso." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "vol2-can-esfera",
            question: "¿Por qué radio 1?",
            steps: [
              { say: "Dividimos el diámetro de cada canica, 2 cm, entre 2." },
              { say: "Calculamos una canica: 4/3 de pi, unos 4,19 cm³; y multiplicamos por 50." },
            ],
            result: { say: "Las 50 canicas ocupan unos 209,44 cm³." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "vol2-can-cuantas",
            question: "¿Cuántas canicas caben sin que se derrame?",
            steps: [
              { say: "Dividimos el hueco entre lo que ocupa una canica: 318,09 : 4,19 da unas 75,9." },
            ],
            result: { say: "Caben 75 canicas; con la 76 ya se derrama." },
          },
        ],
      },
    ],
  },
];
