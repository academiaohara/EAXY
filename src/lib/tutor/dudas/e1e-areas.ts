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
    index: 4,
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
    index: 5,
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
    index: 10,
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
    index: 11,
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
  /* 2 · Del área al lado. */
  {
    id: "e1e-areas-area-lado",
    setId: "e1e-areas",
    index: 2,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "are1b-area-lado-1",
            question: "¿Por qué lado por lado?",
            steps: [{ say: "Recordamos que un cuadrado tiene la base y la altura iguales." }],
            result: { say: "l · l = 196." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "are1b-area-lado-2",
            question: "¿Cómo encuentro 14?",
            steps: [{ say: "Probamos números: 13 · 13 = 169 se queda corto y 14 · 14 = 196 acierta." }],
            result: { say: "La raíz cuadrada de 196." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "are1b-area-lado-3",
            question: "¿Por qué por 4?",
            steps: [{ say: "Sumamos los cuatro lados, que en un cuadrado son iguales." }],
            result: { say: "56 cm." },
          },
        ],
      },
    ],
  },
  /* 3 · La altura de un solar. */
  {
    id: "e1e-areas-solar",
    setId: "e1e-areas",
    index: 3,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "are1b-solar-1",
            question: "¿Qué fórmula uso?",
            steps: [{ say: "Recordamos que el área del rectángulo es base por altura." }],
            result: { say: "A = b · h." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "are1b-solar-2",
            question: "¿Qué es h?",
            steps: [{ say: "Llamamos h a lo que no sabemos, la altura." }],
            result: { say: "54 = 4,5 · h." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "are1b-solar-3",
            question: "¿Por qué dividir?",
            steps: [{ say: "Deshacemos la multiplicación: si 4,5 por algo da 54, ese algo es 54 entre 4,5." }],
            result: { say: "12 m." },
          },
        ],
      },
    ],
  },
  /* 6 · El rombo. */
  {
    id: "e1e-areas-rombo",
    setId: "e1e-areas",
    index: 6,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "are1b-rombo-1",
            question: "¿Por qué entre 2?",
            steps: [{ say: "Dibujamos un rectángulo de lados las diagonales: el rombo ocupa justo la mitad." }],
            result: { say: "96 cm²." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "are1b-rombo-2",
            question: "¿Por qué no uso las diagonales?",
            steps: [{ say: "Recordamos que el perímetro es el borde, y el borde son los lados." }],
            result: { say: "4 · 10 = 40 cm." },
          },
        ],
      },
    ],
  },
  /* 7 · Un trapecio isósceles. */
  {
    id: "e1e-areas-trapecio-7",
    setId: "e1e-areas",
    index: 7,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "are1b-trapecio-1",
            question: "¿Por qué dos veces 10?",
            steps: [{ say: "Recordamos que isósceles significa que los dos lados no paralelos son iguales." }],
            result: { say: "60 cm." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "are1b-trapecio-2",
            question: "¿Por qué sumamos las bases?",
            steps: [{ say: "Juntamos dos trapecios iguales, uno al revés: forman un rectángulo de base 26 + 14, y nos quedamos con la mitad." }],
            result: { say: "160 cm²." },
          },
        ],
      },
    ],
  },
  /* 8 · Triángulo rectángulo. */
  {
    id: "e1e-areas-rectangulo-8",
    setId: "e1e-areas",
    index: 8,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "are1b-rectangulo-1",
            question: "¿Por qué 9 y 12?",
            steps: [{ say: "Vemos que los catetos son perpendiculares: uno hace de base y el otro de altura." }],
            result: { say: "54 dm²." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "are1b-rectangulo-2",
            question: "¿Por qué otra vez el área?",
            steps: [{ say: "Usamos que el área no cambia aunque cambiemos de base: con la hipotenusa también da 54." }],
            result: { say: "15 · a / 2 = 54." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "are1b-rectangulo-3",
            question: "¿Por qué 108?",
            steps: [{ say: "Multiplicamos 54 por 2 para quitar la división." }],
            result: { say: "15 · a = 108." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "are1b-rectangulo-4",
            question: "¿Es lógico 7,2?",
            steps: [{ say: "Comparamos: la altura sobre la hipotenusa tiene que ser menor que los catetos, 9 y 12." }],
            result: { say: "7,2 dm." },
          },
        ],
      },
    ],
  },
  /* 9 · Un hexágono regular. */
  {
    id: "e1e-areas-hexagono",
    setId: "e1e-areas",
    index: 9,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "are1b-hexagono-1",
            question: "¿Por qué 6 · 8?",
            steps: [{ say: "Contamos seis lados iguales de 8 cm." }],
            result: { say: "48 cm." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "are1b-hexagono-2",
            question: "¿Qué es la apotema?",
            steps: [{ say: "Medimos la distancia del centro al punto medio de un lado: es la altura de cada triángulo." }],
            result: { say: "48 · 6,9 / 2 = 165,6 cm²." },
          },
        ],
      },
    ],
  },
  /* 12 · Una corona circular. */
  {
    id: "e1e-areas-corona",
    setId: "e1e-areas",
    index: 12,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "are1b-corona-1",
            question: "¿Por qué restamos?",
            steps: [{ say: "Quitamos el agujero del centro al círculo grande." }],
            result: { say: "49 pi − 16 pi = 33 pi." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "are1b-corona-2",
            question: "¿Por qué al final?",
            steps: [{ say: "Dejamos pi para el final: así multiplicamos una sola vez." }],
            result: { say: "103,62 m²." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "are1b-corona-3",
            question: "¿Por qué sumamos?",
            steps: [{ say: "Contamos los dos bordes de la pista: el de fuera y el de dentro." }],
            result: { say: "22 pi." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "are1b-corona-4",
            question: "¿Cómo sale 69,08?",
            steps: [{ say: "Multiplicamos 22 por 3,14." }],
            result: { say: "69,08 m." },
          },
        ],
      },
    ],
  },
  /* 13 · Una ventana con arco. */
  {
    id: "e1e-areas-ventana",
    setId: "e1e-areas",
    index: 13,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "are1b-ventana-1",
            question: "¿Por qué separar?",
            steps: [{ say: "Partimos la ventana en dos figuras que sabemos medir: un rectángulo y medio círculo." }],
            result: { say: "24 dm²." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "are1b-ventana-2",
            question: "¿Por qué radio 3?",
            steps: [{ say: "Tomamos la mitad del diámetro, que es el ancho de 6 dm." }],
            result: { say: "14,13 dm²." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "are1b-ventana-3",
            question: "¿Por qué sumamos?",
            steps: [{ say: "Juntamos las dos partes del cristal." }],
            result: { say: "38,13 dm²." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "are1b-ventana-4",
            question: "¿Por qué solo tres lados?",
            steps: [{ say: "Vemos que el lado de arriba del rectángulo queda tapado por el arco." }],
            result: { say: "14 dm." },
          },
        ],
      },
      {
        at: 5,
        doubts: [
          {
            id: "are1b-ventana-5",
            question: "¿Por qué pi por el radio?",
            steps: [{ say: "Calculamos la mitad de 2 · pi · r, que es pi · r." }],
            result: { say: "9,42 dm." },
          },
        ],
      },
      {
        at: 6,
        doubts: [
          {
            id: "are1b-ventana-6",
            question: "¿Qué medimos al final?",
            steps: [{ say: "Sumamos todo el borde: lo recto y lo curvo." }],
            result: { say: "23,42 dm." },
          },
        ],
      },
    ],
  },
];
