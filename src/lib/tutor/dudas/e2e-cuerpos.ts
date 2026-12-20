import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º de ESO: dudas de alumno de cada ejercicio del cuaderno `e2e-cuerpos`
 * (`src/components/lesson/notebook/ejercicios/eso2/CuerposEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2E_CUERPOS: ExerciseDoubts[] = [
  /* 0 · Fórmula de Euler en el cubo: 6 + 8 = 12 + 2. */
  {
    id: "e2e-cuerpos-euler",
    setId: "e2e-cuerpos",
    index: 0,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "cue2-euler-partes",
            question: "¿Qué son caras, vértices y aristas?",
            steps: [
              { say: "Llamamos caras a las superficies planas, como los lados de un dado." },
              { say: "Llamamos aristas a las líneas donde se juntan dos caras, y vértices a las esquinas." },
            ],
            result: { say: "Caras: superficies. Aristas: bordes. Vértices: esquinas." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "cue2-euler-caras",
            question: "¿Cómo cuento las caras sin repetir?",
            steps: [
              { say: "Contamos arriba y abajo: 2." },
              { say: "Sumamos las cuatro de alrededor: 6 en total." },
            ],
            result: { say: "C = 6, como un dado." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "cue2-euler-vertices",
            question: "¿Y los vértices?",
            steps: [
              { say: "Contamos las esquinas de la cara de arriba: 4." },
              { say: "Sumamos las de abajo: otras 4." },
            ],
            result: { say: "V = 8." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "cue2-euler-aristas",
            question: "¿Por qué hay 12 aristas?",
            steps: [
              { say: "Contamos el borde de la cara de arriba: 4." },
              { say: "Sumamos el de abajo, 4, y las verticales que las unen, 4.", tex: String.raw`4 + 4 + 4 = 12` },
            ],
            result: { say: "A = 12." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "cue2-euler-formula",
            question: "¿Para qué sirve la fórmula?",
            steps: [
              { say: "Comprobamos que vale en cualquier poliedro sin huecos." },
              { say: "Nos sirve para saber si hemos contado bien." },
            ],
            result: { say: "Si no se cumple, hemos contado mal algo." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "cue2-euler-piramide",
            question: "¿Se cumple en otros cuerpos?",
            steps: [
              { say: "Probamos con una pirámide de base cuadrada: 5 caras, 5 vértices y 8 aristas.", tex: String.raw`5 + 5 = 8 + 2` },
            ],
            result: { say: "Sí: también da 10 a los dos lados." },
          },
        ],
      },
    ],
  },

  /* 1 · Hexágono regular de lado 4 y apotema 3,46: 41,52 cm². */
  {
    id: "e2e-cuerpos-poligono",
    setId: "e2e-cuerpos",
    index: 1,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "cue2-pol-apotema",
            question: "¿Qué es la apotema?",
            steps: [
              { say: "Trazamos una línea desde el centro hasta la mitad de un lado." },
              { say: "La dibujamos perpendicular a ese lado." },
            ],
            result: { say: "La apotema es la distancia del centro a un lado." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "cue2-pol-perimetro",
            question: "¿Por qué 6 por 4?",
            steps: [
              { say: "Contamos los lados: el hexágono tiene 6, todos de 4 cm." },
              { say: "Multiplicamos en vez de sumar seis veces.", tex: String.raw`6 \cdot 4 = 24` },
            ],
            result: { say: "P = 24 cm." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "cue2-pol-formula",
            question: "¿De dónde sale la fórmula?",
            steps: [
              { say: "Partimos el hexágono en 6 triángulos desde el centro." },
              { say: "Calculamos cada uno: base el lado y altura la apotema.", tex: String.raw`\frac{4 \cdot 3{,}46}{2}` },
              { say: "Juntamos los 6: seis lados forman el perímetro." },
            ],
            result: { say: "Área = perímetro por apotema entre 2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "cue2-pol-cuenta",
            question: "¿Cómo sale 41,52?",
            steps: [
              { say: "Multiplicamos 24 por 3,46.", tex: String.raw`24 \cdot 3{,}46 = 83{,}04` },
              { say: "Dividimos entre 2.", tex: String.raw`83{,}04 : 2 = 41{,}52` },
            ],
            result: { say: "A = 41,52 cm²." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "cue2-pol-otros",
            question: "¿Vale para otros polígonos?",
            steps: [
              { say: "Usamos la misma idea en cualquier polígono regular: se parte en triángulos iguales." },
            ],
            result: { say: "Sí: perímetro por apotema entre 2 en todos los regulares." },
          },
        ],
      },
    ],
  },

  /* 2 · Ortoedro 5 × 3 × 4: 94 cm². */
  {
    id: "e2e-cuerpos-ortoedro",
    setId: "e2e-cuerpos",
    index: 3,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "cue2-orto-que-es",
            question: "¿Qué es un ortoedro?",
            steps: [
              { say: "Lo reconocemos como una caja: seis caras rectangulares." },
              { say: "Vemos que todos sus ángulos son rectos." },
            ],
            result: { say: "Es la forma de una caja de zapatos." },
          },
          {
            id: "cue2-orto-area-total",
            question: "¿Qué es el área total?",
            steps: [
              { say: "Desplegamos la caja sobre la mesa." },
              { say: "Sumamos lo que ocupan todas sus caras." },
            ],
            result: { say: "Es el cartón que hace falta para fabricarla." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "cue2-orto-parejas",
            question: "¿Por qué iguales de dos en dos?",
            steps: [
              { say: "Vemos que la tapa de arriba es igual que la de abajo." },
              { say: "Vemos que pasa lo mismo con delante y detrás, y con izquierda y derecha." },
            ],
            result: { say: "Hay 3 parejas de caras iguales." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "cue2-orto-tres-areas",
            question: "¿Por qué tres multiplicaciones?",
            steps: [
              { say: "Calculamos una cara de cada pareja." },
              { say: "Combinamos las medidas de dos en dos: 5 y 3, 5 y 4, 3 y 4.", tex: String.raw`15 \qquad 20 \qquad 12` },
            ],
            result: { say: "Tres caras distintas: 15, 20 y 12 cm²." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "cue2-orto-por-dos",
            question: "¿Por qué multiplicamos por 2 al final?",
            steps: [
              { say: "Sumamos una cara de cada pareja.", tex: String.raw`15 + 20 + 12 = 47` },
              { say: "Duplicamos porque cada cara tiene su pareja.", tex: String.raw`2 \cdot 47 = 94` },
            ],
            result: { say: "A = 94 cm²." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "cue2-orto-volumen",
            question: "¿No es 5 · 3 · 4?",
            steps: [
              { say: "Calculamos 5 · 3 · 4 = 60: eso es el volumen, lo que cabe dentro." },
              { say: "Nos piden el área: lo que mide la superficie." },
            ],
            result: { say: "Volumen 60 cm³; área 94 cm²." },
          },
        ],
      },
    ],
  },

  /* 3 · Pirámide cuadrada de lado 6 y apotema 5: 96 cm². */
  {
    id: "e2e-cuerpos-piramide",
    setId: "e2e-cuerpos",
    index: 4,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "cue2-pir-apotema",
            question: "¿Qué es la apotema de la pirámide?",
            steps: [
              { say: "Miramos una cara lateral: es un triángulo." },
              { say: "Medimos su altura, desde la punta hasta la mitad del lado de la base." },
            ],
            result: { say: "Es la altura de cada triángulo lateral: 5 cm." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "cue2-pir-triangulo",
            question: "¿Cómo sale 15?",
            steps: [
              { say: "Multiplicamos base por altura del triángulo.", tex: String.raw`6 \cdot 5 = 30` },
              { say: "Dividimos entre 2.", tex: String.raw`30 : 2 = 15` },
            ],
            result: { say: "Cada cara lateral mide 15 cm²." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "cue2-pir-cuatro",
            question: "¿Por qué cuatro caras laterales?",
            steps: [
              { say: "Vemos que la base es un cuadrado: tiene 4 lados." },
              { say: "Contamos un triángulo apoyado en cada lado." },
            ],
            result: { say: "4 · 15 = 60 cm² de área lateral." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "cue2-pir-base",
            question: "¿Por qué 6²?",
            steps: [
              { say: "Calculamos el área de un cuadrado: lado por lado.", tex: String.raw`6 \cdot 6 = 36` },
            ],
            result: { say: "La base mide 36 cm²." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "cue2-pir-total",
            question: "¿Qué diferencia hay entre área lateral y total?",
            steps: [
              { say: "Contamos en la lateral solo los triángulos." },
              { say: "Sumamos la base para la total.", tex: String.raw`60 + 36 = 96` },
            ],
            result: { say: "A total = 96 cm²." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "cue2-pir-altura",
            question: "¿La apotema es la altura de la pirámide?",
            steps: [
              { say: "Vemos que la altura baja recta desde la punta al centro de la base." },
              { say: "Vemos que la apotema baja inclinada por una cara: es más larga." },
            ],
            result: { say: "No: la apotema va por la cara; la altura, por dentro." },
          },
        ],
      },
    ],
  },

  /* 4 · Cilindro r = 3, h = 10: 78π ≈ 245,04 cm². */
  {
    id: "e2e-cuerpos-cilindro",
    setId: "e2e-cuerpos",
    index: 7,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "cue2-cil-partes",
            question: "¿Qué partes tiene un cilindro?",
            steps: [
              { say: "Vemos dos tapas redondas, arriba y abajo." },
              { say: "Vemos una parte curva que las une, como la etiqueta de una lata." },
            ],
            result: { say: "Dos círculos y una superficie lateral." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "cue2-cil-rectangulo",
            question: "¿Por qué la parte lateral es un rectángulo?",
            steps: [
              { say: "Cortamos la etiqueta de una lata en vertical." },
              { say: "La estiramos sobre la mesa: queda un rectángulo." },
            ],
            result: { say: "Su base es lo que mide la vuelta: la longitud de la circunferencia." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "cue2-cil-60pi",
            question: "¿Cómo sale 60π?",
            steps: [
              { say: "Calculamos la base del rectángulo.", tex: String.raw`2\pi \cdot 3 = 6\pi` },
              { say: "Multiplicamos por la altura.", tex: String.raw`6\pi \cdot 10 = 60\pi` },
            ],
            result: { say: "Área lateral: 60π cm²." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "cue2-cil-tapas",
            question: "¿Por qué 2 · π · 3²?",
            steps: [
              { say: "Calculamos una tapa: π por el radio al cuadrado.", tex: String.raw`\pi \cdot 9 = 9\pi` },
              { say: "Multiplicamos por 2 porque hay dos tapas.", tex: String.raw`2 \cdot 9\pi = 18\pi` },
            ],
            result: { say: "Las tapas suman 18π cm²." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "cue2-cil-sumar-pi",
            question: "¿Cómo se suma 60π + 18π?",
            steps: [
              { say: "Tratamos π como una cosa: 60 cosas más 18 cosas.", tex: String.raw`60\pi + 18\pi = 78\pi` },
            ],
            result: { say: "78π cm²." },
          },
          {
            id: "cue2-cil-pi-al-final",
            question: "¿Por qué sustituimos π solo al final?",
            steps: [
              { say: "Redondeamos una sola vez y así el error es menor." },
              { say: "Multiplicamos por un π más exacto.", tex: String.raw`78 \cdot 3{,}14159 \approx 245{,}04` },
            ],
            result: { say: "Unos 245,04 cm²." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "cue2-cil-con-314",
            question: "¿Y si uso 3,14?",
            steps: [
              { say: "Multiplicamos.", tex: String.raw`78 \cdot 3{,}14 = 244{,}92` },
              { say: "Vemos que sale un poco menos, porque 3,14 es algo menor que π." },
            ],
            result: { say: "Da casi lo mismo; la diferencia es el redondeo de π." },
          },
        ],
      },
    ],
  },

  /* 5 · Cono r = 3, h = 4: g = 5, 24π ≈ 75,40 cm². */
  {
    id: "e2e-cuerpos-cono",
    setId: "e2e-cuerpos",
    index: 8,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "cue2-cono-generatriz",
            question: "¿Qué es la generatriz?",
            steps: [
              { say: "Trazamos una línea desde la punta del cono hasta el borde de la base." },
              { say: "Vemos que va por la superficie, inclinada." },
            ],
            result: { say: "La generatriz es el lado inclinado del cono." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "cue2-cono-por-que",
            question: "¿Por qué hace falta la generatriz?",
            steps: [
              { say: "Usamos la generatriz en la fórmula del área lateral." },
              { say: "Vemos que el enunciado da la altura, que es otra cosa." },
            ],
            result: { say: "Hay que calcularla antes." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "cue2-cono-triangulo",
            question: "¿Dónde está el triángulo rectángulo?",
            steps: [
              { say: "Cortamos el cono por la mitad, de arriba abajo." },
              { say: "Vemos que la altura y el radio forman un ángulo recto; la generatriz cierra el triángulo." },
            ],
            result: { say: "Radio y altura son catetos; la generatriz, la hipotenusa." },
          },
          {
            id: "cue2-cono-cuenta-g",
            question: "¿Cómo sale 5?",
            steps: [
              { say: "Sumamos los cuadrados.", tex: String.raw`9 + 16 = 25` },
              { say: "Hacemos la raíz.", tex: String.raw`\sqrt{25} = 5` },
            ],
            result: { say: "g = 5 cm." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "cue2-cono-lateral",
            question: "¿Cómo salen 15π y 9π?",
            steps: [
              { say: "Multiplicamos radio por generatriz.", tex: String.raw`3 \cdot 5 = 15` },
              { say: "Calculamos el radio al cuadrado para la base.", tex: String.raw`3^2 = 9` },
            ],
            result: { say: "Lateral 15π cm² y base 9π cm²." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "cue2-cono-total",
            question: "¿Cómo sale 75,40?",
            steps: [
              { say: "Sumamos.", tex: String.raw`15\pi + 9\pi = 24\pi` },
              { say: "Multiplicamos por π y redondeamos a las centésimas.", tex: String.raw`24\pi \approx 75{,}40` },
            ],
            result: { say: "Unos 75,40 cm²." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "cue2-cono-una-tapa",
            question: "¿Por qué solo una base y no dos como el cilindro?",
            steps: [
              { say: "Vemos que el cono termina en punta arriba." },
              { say: "Contamos solo un círculo, el de abajo." },
            ],
            result: { say: "El cono tiene una sola base." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-cuerpos-alambre",
    setId: "e2e-cuerpos",
    index: 2,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "cue2-alm-entre2",
            question: "¿Por qué dividimos entre 2?",
            steps: [
              { say: "Miramos una arista del cubo: separa dos caras." },
              { say: "Al contar los lados de cada cara, esa arista la hemos contado dos veces." },
            ],
            result: { say: "Cada arista la comparten dos caras." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "cue2-alm-cubo",
            question: "¿Cómo compruebo las 12 del cubo?",
            steps: [
              { say: "Contamos: 4 aristas arriba, 4 abajo y 4 verticales." },
            ],
            result: { say: "Son 12, como da la fórmula." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "cue2-alm-caras",
            question: "¿Cómo sé cuántas caras tiene cada uno?",
            steps: [
              { say: "Leemos el nombre en griego: tetra es 4, octa es 8, dodeca es 12, icosa es 20." },
              { say: "Llamamos cubo al hexaedro, que tiene 6 caras." },
            ],
            result: { say: "El nombre dice el número de caras." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "cue2-alm-euler",
            question: "¿Puedo comprobarlo con Euler?",
            steps: [
              { say: "Usamos el icosaedro: 20 caras, 12 vértices y 30 aristas." },
              { say: "Calculamos caras + vértices − aristas = 20 + 12 − 30 = 2." },
            ],
            result: { say: "Cumple la fórmula de Euler." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-cuerpos-cajon",
    setId: "e2e-cuerpos",
    index: 5,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "cue2-caj-tres",
            question: "¿Por qué solo tres productos?",
            steps: [
              { say: "Miramos el cajón: tapa y fondo son iguales, delante y detrás también, y los dos lados también." },
              { say: "Calculamos una de cada pareja." },
            ],
            result: { say: "Hay tres tipos de cara, cada uno dos veces." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "cue2-caj-por2",
            question: "¿Por qué por 2?",
            steps: [
              { say: "Sumamos las dos caras de cada pareja." },
            ],
            result: { say: "Área total = 2 · (suma de las tres caras distintas)." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "cue2-caj-unidad",
            question: "¿Hay que cambiar de unidad?",
            steps: [
              { say: "Comprobamos que las medidas ya están en metros y el precio es por metro cuadrado." },
            ],
            result: { say: "Las unidades casan: no hace falta cambiar nada." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "cue2-caj-aristas",
            question: "¿Por qué 4 de cada?",
            steps: [
              { say: "Contamos las aristas largas: 4, una en cada esquina del largo." },
              { say: "Hacemos lo mismo con el ancho y el alto: 12 aristas en total." },
            ],
            result: { say: "El listón mide 6 m." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-cuerpos-rombo",
    setId: "e2e-cuerpos",
    index: 6,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "cue2-rom-lado",
            question: "¿Para qué necesito el lado?",
            steps: [
              { say: "Vemos que cada cara lateral tiene como base un lado del rombo." },
              { say: "Sin el lado no podemos calcular esos rectángulos." },
            ],
            result: { say: "El lado del rombo es la base de las caras laterales." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "cue2-rom-area",
            question: "¿Por qué diagonal por diagonal entre 2?",
            steps: [
              { say: "Encajamos el rombo en un rectángulo de 16 por 12." },
              { say: "Vemos que el rombo ocupa justo la mitad." },
            ],
            result: { say: "Área del rombo = D · d / 2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "cue2-rom-lateral",
            question: "¿Por qué son rectángulos?",
            steps: [
              { say: "Recordamos que el prisma es recto: las caras laterales son perpendiculares a las bases." },
            ],
            result: { say: "Cada cara lateral es un rectángulo de lado por altura." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "cue2-rom-dos-bases",
            question: "¿Por qué dos veces la base?",
            steps: [
              { say: "Contamos las tapas: el prisma tiene una base arriba y otra abajo." },
            ],
            result: { say: "Área total = lateral + 2 bases." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-cuerpos-tetraedro",
    setId: "e2e-cuerpos",
    index: 9,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "cue2-tet-caras",
            question: "¿Por qué todas las caras son iguales?",
            steps: [
              { say: "Recordamos que un poliedro regular tiene todas sus caras polígonos regulares iguales." },
            ],
            result: { say: "Basta con calcular una cara y multiplicar por 4." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "cue2-tet-mitad",
            question: "¿Por qué 5 y no 10?",
            steps: [
              { say: "Trazamos la altura del triángulo equilátero: cae justo en el punto medio de la base." },
              { say: "Nos queda un triángulo rectángulo con hipotenusa 10 y un cateto de 5." },
            ],
            result: { say: "La altura parte la base por la mitad." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "cue2-tet-raiz",
            question: "¿Cómo sale 8,66?",
            steps: [
              { say: "Probamos: 8,6² = 73,96 y 8,7² = 75,69; está entre los dos." },
              { say: "Usamos la calculadora: la raíz de 75 es 8,660… y redondeamos." },
            ],
            result: { say: "La altura mide unos 8,66 cm." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "cue2-tet-desarrollo",
            question: "¿Cómo es su desarrollo?",
            steps: [
              { say: "Desplegamos el tetraedro: nos queda un triángulo grande partido en 4 triángulos iguales." },
            ],
            result: { say: "El área es la de esos 4 triángulos." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-cuerpos-casquete",
    setId: "e2e-cuerpos",
    index: 10,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "cue2-cas-radio",
            question: "¿Por qué el radio y no el diámetro?",
            steps: [
              { say: "Usamos fórmulas de la esfera escritas con el radio." },
            ],
            result: { say: "R = 5 dm." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "cue2-cas-cilindro",
            question: "¿Por qué como un cilindro?",
            steps: [
              { say: "Envolvemos la esfera en un cilindro que la toca por todo el ecuador." },
              { say: "Usamos lo que vio Arquímedes: una franja de la esfera y la del cilindro a la misma altura tienen la misma área." },
              { say: "Desenrollamos la franja del cilindro: un rectángulo de 2 pi R de largo por h de alto." },
            ],
            result: { say: "Área de un casquete o de una zona = 2 pi R h." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "cue2-cas-esfera",
            question: "¿Y si h fuera el diámetro entero?",
            steps: [
              { say: "Sustituimos h = 10: nos da 2 pi · 5 · 10 = 100 pi." },
              { say: "Comparamos con 4 pi R² = 4 pi · 25 = 100 pi." },
            ],
            result: { say: "Sale la esfera entera: la fórmula funciona." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "cue2-cas-doble",
            question: "¿Por qué la zona es el doble?",
            steps: [
              { say: "Vemos que el área depende solo de la altura, no de dónde se corte." },
              { say: "Con el doble de altura, nos da el doble de área." },
            ],
            result: { say: "4 dm de altura: el doble que 2 dm." },
          },
        ],
      },
    ],
  },
];
