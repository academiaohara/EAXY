import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º ESO: dudas de alumno de cada ejercicio del cuaderno `e1e-metrico`
 * (`src/components/lesson/notebook/ejercicios/eso1/MetricoEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1E_METRICO: ExerciseDoubts[] = [
  {
    id: "e1e-metrico-km-m",
    setId: "e1e-metrico",
    index: 0,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "met1e-km-escalera",
            question: "¿Qué es la escalera de unidades?",
            steps: [
              { say: "Ordenamos las unidades de longitud de mayor a menor.", tex: String.raw`\text{km} \quad \text{hm} \quad \text{dam} \quad \text{m} \quad \text{dm} \quad \text{cm} \quad \text{mm}` },
              { say: "Vemos que cada escalón es 10 veces el siguiente." },
            ],
            result: { say: "Bajar un escalón: por 10. Subir: entre 10." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "met1e-km-tres",
            question: "¿Por qué tres escalones?",
            steps: [{ say: "Contamos de km a m: km, hm, dam, m. Son tres saltos." }],
            result: { say: "Tres saltos de 10: por 1 000.", tex: String.raw`10 \cdot 10 \cdot 10 = 1\,000` },
          },
          {
            id: "met1e-km-multiplicar",
            question: "¿Por qué se multiplica y no se divide?",
            steps: [{ say: "Pasamos a una unidad más pequeña: nos hacen falta más metros que kilómetros." }],
            result: { say: "A unidad más pequeña, número más grande: multiplicamos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "met1e-km-coma",
            question: "¿Cómo se mueve la coma si solo hay un decimal?",
            steps: [{ say: "Movemos la coma tres lugares y rellenamos con ceros los huecos.", tex: String.raw`3{,}5 \to 35 \to 350 \to 3\,500` }],
            result: { say: "Se añaden ceros donde no hay cifras." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "met1e-km-razonable",
            question: "¿Es lógico que salga un número tan grande?",
            steps: [{ say: "Pensamos que un metro es mucho más corto que un kilómetro: hacen falta muchos." }],
            result: { say: "Sí: 3,5 km son 3 500 pasos de un metro, más o menos." },
          },
        ],
      },
    ],
  },
  {
    id: "e1e-metrico-g-kg",
    setId: "e1e-metrico",
    index: 1,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "met1e-g-que-es",
            question: "¿Qué es más pesado, un gramo o un kilo?",
            steps: [{ say: "Pensamos en un kilo de azúcar: son 1 000 gramos." }],
            result: { say: "El kilo: 1 kg = 1 000 g." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "met1e-g-dividir",
            question: "¿Por qué se divide?",
            steps: [{ say: "Pasamos a una unidad más grande: nos hacen falta menos kilos que gramos." }],
            result: { say: "A unidad más grande, número más pequeño: dividimos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "met1e-g-coma",
            question: "¿Dónde está la coma en 2 450?",
            steps: [{ say: "Imaginamos la coma al final: 2 450,0. La movemos tres lugares a la izquierda.", tex: String.raw`2\,450 \to 245 \to 24{,}5 \to 2{,}45` }],
            result: { say: "En un número entero, la coma está al final." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "met1e-g-kg-g",
            question: "¿Se puede decir 2 kg y 450 g?",
            steps: [{ say: "Separamos los kilos enteros, 2, y lo que sobra, 450 g." }],
            result: { say: "Sí: 2,45 kg es lo mismo que 2 kg y 450 g." },
          },
        ],
      },
    ],
  },
  {
    id: "e1e-metrico-vasos",
    setId: "e1e-metrico",
    index: 2,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "met1e-vas-ml",
            question: "¿Qué es un mililitro?",
            steps: [{ say: "Partimos un litro en 1 000 partes: cada una es un mililitro." }],
            result: { say: "1 L = 1 000 mL." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "met1e-vas-misma",
            question: "¿Por qué hay que pasar a la misma unidad?",
            steps: [{ say: "Comparamos 1,5 con 250: parecen muy distintos, pero uno está en litros y otro en mililitros." }],
            result: { say: "Solo se pueden dividir o comparar cantidades en la misma unidad." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "met1e-vas-dividir",
            question: "¿Cómo sale 6?",
            steps: [{ say: "Contamos cuántas veces cabe 250 en 1 500: 250, 500, 750, 1 000, 1 250, 1 500." }],
            result: { say: "Cabe 6 veces." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "met1e-vas-cuarto",
            question: "¿Hay un atajo?",
            steps: [{ say: "Vemos que 250 mL es un cuarto de litro: en cada litro caben 4 vasos." }],
            result: { say: "1,5 L son 4 + 2 = 6 vasos." },
          },
        ],
      },
    ],
  },
  {
    id: "e1e-metrico-superficie",
    setId: "e1e-metrico",
    index: 3,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "met1e-sup-que-es",
            question: "¿Qué significa m²?",
            steps: [{ say: "Pensamos en un cuadrado de 1 metro de lado: su superficie es 1 metro cuadrado." }],
            result: { say: "m² mide superficies, no longitudes." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "met1e-sup-100",
            question: "¿Por qué por 100 y no por 10?",
            steps: [
              { say: "Partimos un cuadrado de 1 dm de lado en tiras de 1 cm: caben 10 por lado." },
              { say: "Contamos los cuadraditos: 10 filas de 10.", tex: String.raw`10 \cdot 10 = 100` },
            ],
            result: { say: "En superficie, cada escalón vale 100." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "met1e-sup-ceros",
            question: "¿Cuántos ceros se añaden?",
            steps: [{ say: "Bajamos dos escalones, de 100 cada uno: añadimos cuatro ceros." }],
            result: { say: "3 m² son 30 000 cm²." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "met1e-sup-al-reves",
            question: "¿Y 50 000 cm² en m²?",
            steps: [{ say: "Dividimos entre 10 000.", tex: String.raw`50\,000 : 10\,000 = 5` }],
            result: { say: "5 m²." },
          },
        ],
      },
    ],
  },
  {
    id: "e1e-metrico-sumar",
    setId: "e1e-metrico",
    index: 4,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "met1e-sum-mezcla",
            question: "¿Se puede sumar directamente 2 + 350 + 4?",
            steps: [{ say: "Pensamos en sumar 2 manzanas y 350 uvas: no da 352 manzanas." }],
            result: { say: "No: primero hay que pasar todo a la misma unidad." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "met1e-sum-hm",
            question: "¿Por qué 4 hm son 400 m?",
            steps: [{ say: "Bajamos dos escalones de hm a m: por 100." }],
            result: { say: "1 hm = 100 m, así que 4 hm = 400 m." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "met1e-sum-km",
            question: "¿Cuánto es en kilómetros?",
            steps: [{ say: "Dividimos entre 1 000.", tex: String.raw`2\,750 : 1\,000 = 2{,}75` }],
            result: { say: "2,75 km." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "met1e-sum-elegir",
            question: "¿Por qué se da en metros?",
            steps: [{ say: "Leemos el enunciado: pide el resultado en metros." }],
            result: { say: "Elegimos la unidad que pide el problema." },
          },
        ],
      },
    ],
  },
  {
    id: "e1e-metrico-acuario",
    setId: "e1e-metrico",
    index: 5,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "met1e-acu-litros",
            question: "¿Qué tienen que ver los centímetros con los litros?",
            steps: [{ say: "Calculamos el volumen con las medidas y luego lo pasamos a litros." }],
            result: { say: "Volumen y capacidad están unidos: 1 dm³ es 1 litro." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "met1e-acu-multiplicar",
            question: "¿Por qué largo por ancho por alto?",
            steps: [
              { say: "Contamos los cubitos de 1 cm³ del fondo: 50 por 30, 1 500." },
              { say: "Apilamos 40 pisos.", tex: String.raw`1\,500 \cdot 40 = 60\,000` },
            ],
            result: { say: "Fondo por altura: el volumen de la caja." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "met1e-acu-dm3",
            question: "¿Por qué un litro son 1 000 cm³?",
            steps: [{ say: "Llenamos un cubo de 10 cm de lado: 10 · 10 · 10 = 1 000 cubitos de 1 cm³." }],
            result: { say: "Ese cubo, 1 dm³, es justo un litro." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "met1e-acu-dm",
            question: "¿Hay otra forma?",
            steps: [{ say: "Pasamos las medidas a decímetros y multiplicamos.", tex: String.raw`5 \cdot 3 \cdot 4 = 60\ \text{dm}^3` }],
            result: { say: "60 dm³ = 60 L: sale lo mismo." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "met1e-acu-botellas",
            question: "¿Cuántas botellas de 1,5 L hacen falta?",
            steps: [{ say: "Dividimos.", tex: String.raw`60 : 1{,}5 = 40` }],
            result: { say: "40 botellas." },
          },
        ],
      },
    ],
  },
];
