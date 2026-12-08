import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º de ESO: dudas de alumno de cada ejercicio del cuaderno `e1e-areas`
 * (`src/components/lesson/notebook/ejercicios/eso1/AreasEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1E_AREAS: ExerciseDoubts[] = [
  /* 0 · Rectángulo 8 × 5: área 40 cm², perímetro 26 cm. */
  {
    id: "e1e-areas-rectangulo",
    setId: "e1e-areas",
    index: 0,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "are1-rect-area-perimetro",
            question: "¿Qué diferencia hay entre área y perímetro?",
            steps: [
              { say: "Medimos el área con lo que cabe dentro: cuadraditos." },
              { say: "Medimos el perímetro con lo que mide el borde: una línea." },
            ],
            result: { say: "Área: lo de dentro, en cm². Perímetro: el borde, en cm." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "are1-rect-multiplicar",
            question: "¿Por qué se multiplica en vez de contar?",
            steps: [
              { say: "Vemos 5 filas y cada fila tiene 8 cuadraditos." },
              { say: "Sumamos 8 cinco veces, que es lo mismo que multiplicar.", tex: String.raw`8 + 8 + 8 + 8 + 8 = 8 \cdot 5 = 40` },
            ],
            result: { say: "Caben 40 cuadraditos de 1 cm²: 40 cm²." },
          },
          {
            id: "are1-rect-cm2",
            question: "¿Qué significa cm²?",
            steps: [
              { say: "Llamamos centímetro cuadrado a un cuadradito de 1 cm de lado." },
              { say: "Contamos el área en esos cuadraditos." },
            ],
            result: { say: "1 cm² es un cuadrado de 1 cm por 1 cm." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "are1-rect-cuatro-lados",
            question: "¿Por qué sumamos cuatro números si solo nos dan dos?",
            steps: [
              { say: "Recordamos que el rectángulo tiene los lados opuestos iguales." },
              { say: "Sumamos dos bases y dos alturas.", tex: String.raw`2 \cdot 8 + 2 \cdot 5 = 16 + 10 = 26` },
            ],
            result: { say: "El perímetro es 26 cm." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "are1-rect-unidades",
            question: "¿Por qué uno lleva cm² y el otro cm?",
            steps: [
              { say: "Para el área contamos cuadraditos." },
              { say: "Para el perímetro medimos una longitud, como con una regla." },
            ],
            result: { say: "Área en cm² y perímetro en cm." },
          },
        ],
      },
    ],
  },

  /* 1 · Triángulo de base 10 y altura 6: 30 cm². */
  {
    id: "e1e-areas-triangulo",
    setId: "e1e-areas",
    index: 1,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "are1-tri-altura",
            question: "¿Qué es la altura del triángulo?",
            steps: [
              { say: "Bajamos una línea desde el vértice de arriba hasta la base." },
              { say: "La trazamos perpendicular a la base, formando un ángulo recto." },
            ],
            result: { say: "La altura es esa distancia en vertical: 6 cm." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "are1-tri-mitad",
            question: "¿Por qué es la mitad de un rectángulo?",
            steps: [
              { say: "Dibujamos el rectángulo de base 10 y altura 6 alrededor del triángulo." },
              { say: "Vemos que lo que sobra fuera son dos trozos que, juntos, forman otro triángulo igual." },
            ],
            result: { say: "El triángulo ocupa justo la mitad del rectángulo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "are1-tri-cuenta",
            question: "¿Cómo sale 30?",
            steps: [
              { say: "Multiplicamos base por altura.", tex: String.raw`10 \cdot 6 = 60` },
              { say: "Tomamos la mitad.", tex: String.raw`60 : 2 = 30` },
            ],
            result: { say: "El área es 30 cm²." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "are1-tri-sin-dividir",
            question: "¿Y si se me olvida dividir entre 2?",
            steps: [
              { say: "Nos saldría 60: el área del rectángulo entero." },
              { say: "Lo comprobamos pensando que el triángulo es más pequeño que el rectángulo." },
            ],
            result: { say: "Sin dividir entre 2 el resultado es el doble de lo correcto." },
          },
        ],
      },
    ],
  },

  /* 2 · Romboide de base 9 y altura 4: 36 cm². */
  {
    id: "e1e-areas-romboide",
    setId: "e1e-areas",
    index: 2,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "are1-romb-que-es",
            question: "¿Qué es un romboide?",
            steps: [
              { say: "Lo reconocemos porque tiene los lados opuestos paralelos, como un rectángulo." },
              { say: "Vemos que está inclinado: sus ángulos no son rectos." },
            ],
            result: { say: "Es como un rectángulo empujado de lado." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "are1-romb-cortar",
            question: "¿Por qué no cambia el área al cortar y mover el trozo?",
            steps: [
              { say: "Cortamos un triángulo de un lado." },
              { say: "Lo pegamos en el otro lado: no quitamos ni añadimos nada." },
            ],
            result: { say: "La superficie es la misma; solo cambia de forma." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "are1-romb-lado-inclinado",
            question: "¿Por qué no usamos el lado inclinado?",
            steps: [
              { say: "Vemos que el rectángulo que sale tiene de alto la altura, no el lado inclinado." },
              { say: "Multiplicamos base por altura.", tex: String.raw`9 \cdot 4 = 36` },
            ],
            result: { say: "Se usa la altura, que es la distancia en vertical: 36 cm²." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "are1-romb-igual-rect",
            question: "¿Entonces es igual que el rectángulo?",
            steps: [
              { say: "Comparamos con un rectángulo de 9 por 4: también da 36." },
            ],
            result: { say: "Sí: misma base y misma altura, misma área." },
          },
        ],
      },
    ],
  },

  /* 3 · Trapecio de bases 12 y 6, altura 5: 45 cm². */
  {
    id: "e1e-areas-trapecio",
    setId: "e1e-areas",
    index: 3,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "are1-trap-dos-bases",
            question: "¿Por qué tiene dos bases?",
            steps: [
              { say: "Llamamos bases a los dos lados paralelos del trapecio." },
              { say: "Vemos que no miden lo mismo: la mayor 12 y la menor 6." },
            ],
            result: { say: "B = 12 cm es la base mayor y b = 6 cm la menor." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "are1-trap-dar-vuelta",
            question: "¿Por qué ponemos otro trapecio dado la vuelta?",
            steps: [
              { say: "Giramos una copia y la pegamos al lado." },
              { say: "Vemos que encajan y forman un romboide, que ya sabemos calcular." },
            ],
            result: { say: "Es un truco para usar una figura conocida." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "are1-trap-base-suma",
            question: "¿Por qué la base del romboide es 12 + 6?",
            steps: [
              { say: "Miramos la base de abajo: la mayor de un trapecio más la menor del otro, que está girado." },
              { say: "Multiplicamos por la altura.", tex: String.raw`(12 + 6) \cdot 5 = 18 \cdot 5 = 90` },
            ],
            result: { say: "El romboide mide 90 cm²." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "are1-trap-mitad",
            question: "¿Por qué dividimos entre 2?",
            steps: [
              { say: "Recordamos que el romboide está hecho con dos trapecios iguales." },
              { say: "Nos quedamos con uno.", tex: String.raw`90 : 2 = 45` },
            ],
            result: { say: "El trapecio mide 45 cm²." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "are1-trap-media",
            question: "¿Hay otra forma de verlo?",
            steps: [
              { say: "Calculamos la media de las dos bases.", tex: String.raw`(12 + 6) : 2 = 9` },
              { say: "Multiplicamos por la altura.", tex: String.raw`9 \cdot 5 = 45` },
            ],
            result: { say: "Es como un rectángulo de base 9 y altura 5." },
          },
        ],
      },
    ],
  },

  /* 4 · Círculo de radio 3: área 28,26 cm², longitud 18,84 cm. */
  {
    id: "e1e-areas-circulo",
    setId: "e1e-areas",
    index: 4,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "are1-circ-pi",
            question: "¿Por qué usamos 3,14?",
            steps: [
              { say: "Usamos π, que tiene infinitos decimales." },
              { say: "Nos quedamos con 3,14 para poder hacer la cuenta a mano." },
            ],
            result: { say: "3,14 es π redondeado a dos decimales." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "are1-circ-cuadrado",
            question: "¿Qué significa r²?",
            steps: [
              { say: "Multiplicamos el radio por sí mismo.", tex: String.raw`r^2 = 3 \cdot 3 = 9` },
              { say: "Vemos que no es 3 por 2: eso daría 6." },
            ],
            result: { say: "r² = 9." },
          },
          {
            id: "are1-circ-multiplicar",
            question: "¿Cómo sale 28,26?",
            steps: [
              { say: "Multiplicamos 3,14 por 9 como si no hubiera coma.", tex: String.raw`314 \cdot 9 = 2826` },
              { say: "Ponemos dos decimales, los mismos que tenía 3,14.", tex: String.raw`3{,}14 \cdot 9 = 28{,}26` },
            ],
            result: { say: "El área es 28,26 cm²." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "are1-circ-longitud",
            question: "¿Cómo sale 18,84?",
            steps: [
              { say: "Multiplicamos primero 2 por 3.", tex: String.raw`2 \cdot 3 = 6` },
              { say: "Multiplicamos por 3,14.", tex: String.raw`6 \cdot 3{,}14 = 18{,}84` },
            ],
            result: { say: "La longitud es 18,84 cm." },
          },
          {
            id: "are1-circ-circulo-circunferencia",
            question: "¿Qué diferencia hay entre círculo y circunferencia?",
            steps: [
              { say: "Llamamos circunferencia a la línea del borde." },
              { say: "Llamamos círculo a la superficie de dentro, con el borde incluido." },
            ],
            result: { say: "La longitud es de la circunferencia y el área, del círculo." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "are1-circ-comprobar",
            question: "¿Es razonable que el área sea 28,26?",
            steps: [
              { say: "Comparamos con el cuadrado que rodea al círculo: lado 6, área 36." },
              { say: "Vemos que el círculo es algo más pequeño que ese cuadrado." },
            ],
            result: { say: "Sí: 28,26 es algo menos que 36." },
          },
        ],
      },
    ],
  },

  /* 5 · Habitación en L: 10 × 8 menos 4 × 3 = 68 m². */
  {
    id: "e1e-areas-compuesta",
    setId: "e1e-areas",
    index: 5,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "are1-comp-l",
            question: "¿Cómo se calcula una figura que no es un rectángulo?",
            steps: [
              { say: "Buscamos figuras que sí sabemos calcular." },
              { say: "Pensamos la L como un rectángulo grande al que le quitamos una esquina." },
            ],
            result: { say: "Se calcula con rectángulos: uno grande menos uno pequeño." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "are1-comp-grande",
            question: "¿Por qué calculamos el rectángulo entero si le falta una esquina?",
            steps: [
              { say: "Calculamos primero todo como si la esquina estuviera.", tex: String.raw`10 \cdot 8 = 80` },
              { say: "Luego quitamos lo que sobra." },
            ],
            result: { say: "El rectángulo completo mide 80 m²." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "are1-comp-esquina",
            question: "¿Cuánto mide la esquina?",
            steps: [
              { say: "Vemos que la esquina es otro rectángulo, de 4 por 3.", tex: String.raw`4 \cdot 3 = 12` },
            ],
            result: { say: "La esquina mide 12 m²." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "are1-comp-restar",
            question: "¿Por qué restamos y no sumamos?",
            steps: [
              { say: "Recordamos que la esquina no es parte de la habitación." },
              { say: "La quitamos del total.", tex: String.raw`80 - 12 = 68` },
            ],
            result: { say: "La habitación tiene 68 m²." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "are1-comp-otra-forma",
            question: "¿Se puede hacer sumando?",
            steps: [
              { say: "Partimos la L en dos rectángulos: 10 por 5 y 6 por 3.", tex: String.raw`50 + 18 = 68` },
            ],
            result: { say: "Sí, y sale lo mismo: 68 m²." },
          },
        ],
      },
    ],
  },
];
