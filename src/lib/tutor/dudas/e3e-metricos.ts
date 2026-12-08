import type { ExerciseDoubts } from "../doubts";

/**
 * 3.º de ESO · Problemas métricos en el plano: dudas de alumno de cada ejercicio del cuaderno
 * `e3e-metricos` (`src/components/lesson/notebook/ejercicios/eso3/`). Una entrada por ejercicio,
 * con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E3E_METRICOS: ExerciseDoubts[] = [
  /* 0 · Diagonal de un rectángulo de 9 × 12 → 15 cm. */
  {
    id: "e3e-metricos-diagonal",
    setId: "e3e-metricos",
    index: 0,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "met3-diag-que-es",
            question: "¿Qué es la diagonal de un rectángulo?",
            steps: [
              { say: "Unimos dos esquinas opuestas con un segmento: esa es la diagonal." },
              { say: "Vemos que parte el rectángulo en dos triángulos iguales." },
            ],
            result: { say: "La diagonal va de una esquina a la opuesta." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "met3-diag-rectangulo",
            question: "¿Por qué el triángulo es rectángulo?",
            steps: [
              { say: "Miramos la esquina entre los lados de 9 y 12: los ángulos de un rectángulo son rectos." },
              { say: "Vemos que la diagonal queda enfrente de ese ángulo recto: es la hipotenusa." },
            ],
            result: { say: "Los lados son los catetos y la diagonal, la hipotenusa." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "met3-diag-pitagoras",
            question: "¿Qué dice el teorema de Pitágoras?",
            steps: [
              { say: "Escribimos la relación entre los lados de un triángulo rectángulo.", tex: String.raw`a^2 = b^2 + c^2` },
              { say: "Leemos: la hipotenusa al cuadrado es la suma de los catetos al cuadrado." },
            ],
            result: { say: "Solo vale en triángulos rectángulos." },
          },
          {
            id: "met3-diag-no-sumar",
            question: "¿Por qué no sumamos 9 + 12?",
            steps: [
              { say: "Vemos que 9 + 12 = 21 sería ir por los dos lados, dando la vuelta." },
              { say: "Medimos el camino recto, que es más corto: por eso usamos Pitágoras." },
            ],
            result: { say: "La diagonal es más corta que la suma de los lados." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "met3-diag-raiz",
            question: "¿Por qué hacemos la raíz al final?",
            steps: [
              { say: "Vemos que lo que hemos calculado es d al cuadrado, no d." },
              { say: "Deshacemos el cuadrado con la raíz.", tex: String.raw`\sqrt{225} = 15 \qquad 15 \cdot 15 = 225` },
            ],
            result: { say: "La diagonal mide 15 cm." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "met3-diag-razonable",
            question: "¿Tiene sentido que mida 15?",
            steps: [
              { say: "Comparamos: la diagonal tiene que ser más larga que el lado mayor, 12." },
              { say: "Y vemos que es más corta que 9 + 12 = 21: el 15 está entre los dos." },
            ],
            result: { say: "Sí: la hipotenusa siempre es el lado más largo, pero menor que la suma de los otros dos." },
          },
        ],
      },
    ],
  },

  /* 1 · Triángulo equilátero de lado 10: h ≈ 8,66 cm, A ≈ 43,30 cm². */
  {
    id: "e3e-metricos-equilatero",
    setId: "e3e-metricos",
    index: 1,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "met3-equi-que-es",
            question: "¿Qué es un triángulo equilátero?",
            steps: [
              { say: "Lo reconocemos porque tiene los tres lados iguales: aquí, 10 cm cada uno." },
              { say: "Vemos que también sus tres ángulos son iguales, de 60°." },
            ],
            result: { say: "Equilátero: tres lados iguales." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "met3-equi-punto-medio",
            question: "¿Por qué la altura cae en el punto medio?",
            steps: [
              { say: "Vemos que el triángulo es simétrico: la altura lo parte en dos mitades iguales." },
              { say: "Partimos la base de 10 en dos trozos de 5." },
            ],
            result: { say: "En el equilátero, la altura cae justo en la mitad de la base." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "met3-equi-restar",
            question: "¿Por qué ahora se resta en Pitágoras?",
            steps: [
              { say: "Vemos que ahora conocemos la hipotenusa, 10, y buscamos un cateto." },
              { say: "Despejamos el cateto.", tex: String.raw`h^2 = 10^2 - 5^2 = 100 - 25 = 75` },
            ],
            result: { say: "Para un cateto, se resta: hipotenusa² − otro cateto²." },
          },
          {
            id: "met3-equi-raiz-75",
            question: "¿Cómo sale 8,66?",
            steps: [
              { say: "Hacemos la raíz de 75 con la calculadora: no es exacta.", tex: String.raw`\sqrt{75} = 8{,}660\ldots` },
              { say: "Redondeamos a las centésimas." },
            ],
            result: { say: "La altura mide unos 8,66 cm." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "met3-equi-area",
            question: "¿Por qué el área es base por altura entre 2?",
            steps: [
              { say: "Vemos que un triángulo es la mitad de un rectángulo con la misma base y altura." },
              { say: "Multiplicamos y dividimos entre 2.", tex: String.raw`\frac{10 \cdot 8{,}66}{2} = \frac{86{,}6}{2} = 43{,}3` },
            ],
            result: { say: "El área es unos 43,30 cm²." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "met3-equi-unidades",
            question: "¿Por qué el área va en cm²?",
            steps: [
              { say: "Multiplicamos dos longitudes en cm: centímetros por centímetros." },
              { say: "Contamos cuántos cuadraditos de 1 cm de lado caben dentro." },
            ],
            result: { say: "Las áreas se miden en unidades al cuadrado." },
          },
        ],
      },
    ],
  },

  /* 2 · Mediatriz de A(0, 0) y B(6, 0): P(3, 4) a 5 de los dos. */
  {
    id: "e3e-metricos-mediatriz",
    setId: "e3e-metricos",
    index: 2,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "met3-medi-que-es",
            question: "¿Qué es la mediatriz?",
            steps: [
              { say: "Dibujamos la recta perpendicular al segmento AB que pasa por su punto medio." },
              { say: "Vemos que cada punto de esa recta está igual de lejos de A que de B." },
            ],
            result: { say: "La mediatriz es la recta de los puntos que equidistan de A y B." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "met3-medi-por-que-distancias",
            question: "¿Por qué basta con comparar distancias?",
            steps: [
              { say: "Usamos la definición: estar en la mediatriz es estar a la misma distancia de A y de B." },
              { say: "Calculamos las dos distancias y miramos si son iguales." },
            ],
            result: { say: "Si las distancias coinciden, P está en la mediatriz." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "met3-medi-pa",
            question: "¿Cómo se calcula PA?",
            steps: [
              { say: "Contamos lo que separa P de A en horizontal y en vertical: 3 y 4." },
              { say: "Aplicamos Pitágoras.", tex: String.raw`\sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5` },
            ],
            result: { say: "P está a 5 unidades de A." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "met3-medi-pb",
            question: "¿De dónde sale 6 − 3?",
            steps: [
              { say: "Restamos las x de B y de P: lo que se avanza en horizontal.", tex: String.raw`6 - 3 = 3` },
              { say: "Restamos las y: 4 − 0 = 4. Aplicamos Pitágoras.", tex: String.raw`\sqrt{3^2 + 4^2} = 5` },
            ],
            result: { say: "P también está a 5 de B." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "met3-medi-x-3",
            question: "¿Se podía ver más rápido?",
            steps: [
              { say: "Calculamos el punto medio de AB: x = 3." },
              { say: "Vemos que la mediatriz es la recta vertical x = 3, y P tiene x = 3." },
            ],
            result: { say: "Sí: P está en la recta x = 3, que es la mediatriz." },
          },
        ],
      },
    ],
  },

  /* 3 · Trapecio isósceles de bases 12 y 6, lados 5: h = 4, área 36 cm². */
  {
    id: "e3e-metricos-trapecio",
    setId: "e3e-metricos",
    index: 3,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "met3-trap-que-es",
            question: "¿Qué es un trapecio isósceles?",
            steps: [
              { say: "Reconocemos un trapecio porque tiene dos lados paralelos: las bases." },
              { say: "Decimos isósceles porque los otros dos lados son iguales." },
            ],
            result: { say: "Bases paralelas y lados iguales: es simétrico." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "met3-trap-sobra-3",
            question: "¿De dónde sale el 3?",
            steps: [
              { say: "Restamos las bases: la grande sobresale 6 cm en total.", tex: String.raw`12 - 6 = 6` },
              { say: "Repartimos esos 6 cm entre los dos lados, porque es simétrico.", tex: String.raw`6 : 2 = 3` },
            ],
            result: { say: "A cada lado sobresalen 3 cm." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "met3-trap-altura",
            question: "¿Cómo sale la altura 4?",
            steps: [
              { say: "Vemos un triángulo rectángulo en cada lado: hipotenusa 5, cateto 3." },
              { say: "Restamos en Pitágoras.", tex: String.raw`\sqrt{25 - 9} = \sqrt{16} = 4` },
            ],
            result: { say: "La altura del trapecio es 4 cm." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "met3-trap-formula",
            question: "¿Por qué el área es la media de las bases por la altura?",
            steps: [
              { say: "Ponemos dos trapecios iguales, uno al revés: forman un rectángulo de base 12 + 6 y altura 4." },
              { say: "Tomamos la mitad de ese rectángulo.", tex: String.raw`\frac{(12 + 6) \cdot 4}{2} = \frac{72}{2} = 36` },
            ],
            result: { say: "El área es 36 cm²." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "met3-trap-otra-forma",
            question: "¿Se puede hacer partiéndolo en trozos?",
            steps: [
              { say: "Calculamos el rectángulo del centro.", tex: String.raw`6 \cdot 4 = 24` },
              { say: "Calculamos los dos triángulos de los lados.", tex: String.raw`2 \cdot \frac{3 \cdot 4}{2} = 12` },
              { say: "Sumamos.", tex: String.raw`24 + 12 = 36` },
            ],
            result: { say: "Sí: sale lo mismo, 36 cm²." },
          },
        ],
      },
    ],
  },

  /* 4 · Corona circular de radios 5 y 3: 16π ≈ 50,27 cm². */
  {
    id: "e3e-metricos-corona",
    setId: "e3e-metricos",
    index: 4,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "met3-corona-que-es",
            question: "¿Qué es una corona circular?",
            steps: [
              { say: "Dibujamos dos circunferencias con el mismo centro, una dentro de otra." },
              { say: "Llamamos corona a la zona entre las dos, como un anillo." },
            ],
            result: { say: "Es el anillo entre dos circunferencias concéntricas." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "met3-corona-restar",
            question: "¿Por qué se restan las áreas?",
            steps: [
              { say: "Tomamos el círculo grande entero." },
              { say: "Le quitamos el agujero del centro, que es el círculo pequeño." },
            ],
            result: { say: "Corona = círculo grande − círculo pequeño." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "met3-corona-factor-comun",
            question: "¿De dónde salen 25 y 9?",
            steps: [
              { say: "Elevamos los radios al cuadrado.", tex: String.raw`5^2 = 25 \qquad 3^2 = 9` },
              { say: "Sacamos π fuera porque está en los dos términos.", tex: String.raw`25\pi - 9\pi = 16\pi` },
            ],
            result: { say: "El área es 16π cm²." },
          },
          {
            id: "met3-corona-no-restar-radios",
            question: "¿Por qué no restar primero los radios, 5 − 3 = 2?",
            steps: [
              { say: "Calculamos con esa idea.", tex: String.raw`\pi \cdot 2^2 = 4\pi` },
              { say: "Vemos que sale mucho menos: eso sería un círculo de radio 2, no la corona." },
            ],
            result: { say: "Hay que restar áreas, no radios." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "met3-corona-redondear",
            question: "¿Cómo sale 50,27?",
            steps: [
              { say: "Multiplicamos por π ≈ 3,14159.", tex: String.raw`16 \cdot 3{,}14159 \approx 50{,}265` },
              { say: "Redondeamos a las centésimas: la cifra siguiente es 5, así que subimos." },
            ],
            result: { say: "Unos 50,27 cm²." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "met3-corona-exacto",
            question: "¿Por qué se da también 16π?",
            steps: [
              { say: "Vemos que 16π es el valor exacto; 50,27 es una aproximación." },
            ],
            result: { say: "Con π el resultado es exacto; en decimal, aproximado." },
          },
        ],
      },
    ],
  },

  /* 5 · Sector de radio 6 y 60°: área 6π ≈ 18,85, arco 2π ≈ 6,28. */
  {
    id: "e3e-metricos-sector",
    setId: "e3e-metricos",
    index: 5,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "met3-sector-que-es",
            question: "¿Qué es un sector circular?",
            steps: [
              { say: "Cortamos el círculo con dos radios, como una porción de pizza." },
              { say: "Llamamos amplitud al ángulo entre los dos radios: aquí, 60°." },
            ],
            result: { say: "Es una porción del círculo entre dos radios." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "met3-sector-sexta",
            question: "¿Por qué dividimos 60 entre 360?",
            steps: [
              { say: "Recordamos que el círculo entero son 360°." },
              { say: "Calculamos qué parte son 60°.", tex: String.raw`\frac{60}{360} = \frac{1}{6}` },
            ],
            result: { say: "El sector es la sexta parte del círculo: caben 6 iguales." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "met3-sector-area",
            question: "¿Cómo sale 6π?",
            steps: [
              { say: "Calculamos el área del círculo entero.", tex: String.raw`\pi \cdot 6^2 = 36\pi` },
              { say: "Tomamos la sexta parte.", tex: String.raw`\frac{36\pi}{6} = 6\pi \approx 18{,}85` },
            ],
            result: { say: "El área del sector es 6π cm², unos 18,85 cm²." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "met3-sector-arco",
            question: "¿Qué es la longitud del arco?",
            steps: [
              { say: "Medimos solo la parte curva del borde del sector." },
              { say: "Calculamos la circunferencia entera y tomamos la sexta parte.", tex: String.raw`2\pi \cdot 6 = 12\pi \qquad \frac{12\pi}{6} = 2\pi` },
            ],
            result: { say: "El arco mide 2π cm, unos 6,28 cm." },
          },
          {
            id: "met3-sector-area-o-longitud",
            question: "¿Cuándo se usa πr² y cuándo 2πr?",
            steps: [
              { say: "Usamos π r² para lo de dentro: el área." },
              { say: "Usamos 2π r para el borde: la longitud." },
            ],
            result: { say: "Área: πr², en cm². Longitud: 2πr, en cm." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "met3-sector-perimetro",
            question: "¿Y el perímetro del sector?",
            steps: [
              { say: "Sumamos el arco y los dos radios.", tex: String.raw`2\pi + 6 + 6 \approx 18{,}28` },
            ],
            result: { say: "El perímetro son unos 18,28 cm." },
          },
        ],
      },
    ],
  },
];
