import type { ExerciseDoubts } from "../doubts";

/**
 * 4.º de ESO · Semejanza: dudas de alumno de cada ejercicio del cuaderno
 * `e4e-semejanza` (`src/components/lesson/notebook/ejercicios/eso4/`). Una entrada por ejercicio,
 * con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E4E_SEMEJANZA: ExerciseDoubts[] = [
  /* 0 · Razón de semejanza: 3-4-5 y 7,5-10-12,5 → k = 2,5. */
  {
    id: "e4e-semejanza-razon",
    setId: "e4e-semejanza",
    index: 0,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "sem4-razon-semejantes",
            question: "¿Qué significa que dos triángulos sean semejantes?",
            steps: [
              { say: "Vemos que tienen la misma forma, aunque distinto tamaño: uno es una ampliación del otro." },
              { say: "Comprobamos que todos los lados se multiplican por el mismo número." },
            ],
            result: { say: "Semejantes: misma forma, lados proporcionales." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "sem4-razon-correspondientes",
            question: "¿Cómo sé qué lado va con cuál?",
            steps: [
              { say: "Ordenamos los lados de cada triángulo de menor a mayor." },
              { say: "Emparejamos el menor con el menor, el mediano con el mediano y el mayor con el mayor." },
            ],
            result: { say: "Los lados correspondientes ocupan el mismo lugar en el orden." },
          },
          {
            id: "sem4-razon-dividir",
            question: "¿Cómo sale 7,5 entre 3 = 2,5?",
            steps: [
              { say: "Lo comprobamos multiplicando.", tex: String.raw`3 \cdot 2{,}5 = 7{,}5` },
              { say: "Hacemos lo mismo con los otros.", tex: String.raw`4 \cdot 2{,}5 = 10 \qquad 5 \cdot 2{,}5 = 12{,}5` },
            ],
            result: { say: "Cada lado grande es 2,5 veces el pequeño." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sem4-razon-una-distinta",
            question: "¿Y si una razón no coincidiera?",
            steps: [
              { say: "Cambiamos el último lado por 13.", tex: String.raw`\frac{13}{5} = 2{,}6 \neq 2{,}5` },
              { say: "Vemos que ya no es una ampliación exacta: la forma cambia." },
            ],
            result: { say: "Basta con que una razón sea distinta para que no sean semejantes." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "sem4-razon-al-reves",
            question: "¿La razón no podría ser 0,4?",
            steps: [
              { say: "Dividimos el pequeño entre el grande.", tex: String.raw`\frac{3}{7{,}5} = 0{,}4` },
              { say: "Vemos que es la razón para reducir del grande al pequeño." },
            ],
            result: { say: "Depende del sentido: 2,5 para ampliar, 0,4 para reducir." },
          },
        ],
      },
    ],
  },

  /* 1 · Plano a escala 1:200: 2,5 cm × 2 cm → 5 m × 4 m. */
  {
    id: "e4e-semejanza-escala",
    setId: "e4e-semejanza",
    index: 1,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "sem4-escala-que-es",
            question: "¿Qué significa escala 1:200?",
            steps: [
              { say: "Leemos 1:200 como «1 en el plano son 200 en la realidad»." },
              { say: "Usamos la misma unidad a los dos lados: 1 cm son 200 cm." },
            ],
            result: { say: "El plano es 200 veces más pequeño que la realidad." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "sem4-escala-unidades",
            question: "¿Por qué 200 cm y no 200 m?",
            steps: [
              { say: "Vemos que la escala no tiene unidades: dice cuántas veces." },
              { say: "Medimos el plano en cm, así que la realidad sale en cm." },
            ],
            result: { say: "La unidad que entra es la que sale." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sem4-escala-multiplicar",
            question: "¿Por qué se multiplica y no se divide?",
            steps: [
              { say: "Vemos que pasamos del plano, pequeño, a la realidad, grande." },
              { say: "Multiplicamos para hacerlo más grande.", tex: String.raw`2{,}5 \cdot 200 = 500` },
            ],
            result: { say: "Del plano a la realidad se multiplica; de la realidad al plano, se divide." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sem4-escala-metros",
            question: "¿Cómo se pasa de cm a m?",
            steps: [
              { say: "Recordamos que 1 m son 100 cm." },
              { say: "Dividimos entre 100.", tex: String.raw`500 : 100 = 5 \qquad 400 : 100 = 4` },
            ],
            result: { say: "La habitación mide 5 m por 4 m." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "sem4-escala-area",
            question: "¿La superficie también es 200 veces mayor?",
            steps: [
              { say: "Calculamos la superficie en el plano y en la realidad.", tex: String.raw`2{,}5 \cdot 2 = 5\ \text{cm}^2 \qquad 500 \cdot 400 = 200\,000\ \text{cm}^2` },
              { say: "Dividimos: es 40 000 veces mayor, que es 200 al cuadrado.", tex: String.raw`200^2 = 40\,000` },
            ],
            result: { say: "No: las superficies se multiplican por la escala al cuadrado." },
          },
        ],
      },
    ],
  },

  /* 2 · Teorema de Tales: 5/4 = x/6 → x = 7,5. */
  {
    id: "e4e-semejanza-tales",
    setId: "e4e-semejanza",
    index: 3,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "sem4-tales-dice",
            question: "¿Qué dice el teorema de Tales?",
            steps: [
              { say: "Cortamos dos rectas con varias paralelas." },
              { say: "Vemos que los trozos de una recta son proporcionales a los trozos correspondientes de la otra." },
            ],
            result: { say: "Las paralelas reparten las dos rectas en la misma proporción." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "sem4-tales-proporcion",
            question: "¿Cómo sé qué segmentos van juntos?",
            steps: [
              { say: "Emparejamos los segmentos que están entre las mismas dos paralelas: AB con A'B', BC con B'C'." },
              { say: "Ponemos los de la misma recta siempre en el mismo sitio de la fracción." },
            ],
            result: { say: "Cada segmento va con el que está entre las mismas paralelas." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sem4-tales-despejar",
            question: "¿Cómo se despeja x?",
            steps: [
              { say: "Multiplicamos los dos lados por 6 para dejar x sola.", tex: String.raw`6 \cdot \frac{5}{4} = x` },
              { say: "Operamos.", tex: String.raw`\frac{30}{4} = 7{,}5` },
            ],
            result: { say: "B'C' mide 7,5 cm." },
          },
          {
            id: "sem4-tales-razon",
            question: "¿Se puede hacer más rápido?",
            steps: [
              { say: "Calculamos la razón entre las dos rectas.", tex: String.raw`\frac{5}{4} = 1{,}25` },
              { say: "Multiplicamos el segmento por esa razón.", tex: String.raw`6 \cdot 1{,}25 = 7{,}5` },
            ],
            result: { say: "Cada segmento de la segunda recta es 1,25 veces el de la primera." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "sem4-tales-razonable",
            question: "¿Tiene sentido que salga 7,5?",
            steps: [
              { say: "Vemos que BC es mayor que AB, así que B'C' tiene que ser mayor que A'B' = 5." },
              { say: "Comprobamos la proporción.", tex: String.raw`\frac{7{,}5}{6} = 1{,}25 = \frac{5}{4}` },
            ],
            result: { say: "Sí: guarda la misma proporción que en la otra recta." },
          },
        ],
      },
    ],
  },

  /* 3 · Cubo de 2 cm a 6 cm: área ×9, volumen ×27. */
  {
    id: "e4e-semejanza-areas-volumenes",
    setId: "e4e-semejanza",
    index: 4,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "sem4-cubo-no-triple",
            question: "Si la arista es el triple, ¿no es todo el triple?",
            steps: [
              { say: "Calculamos el área de una cara en los dos cubos.", tex: String.raw`2^2 = 4 \qquad 6^2 = 36` },
              { say: "Vemos que 36 es 9 veces 4, no 3 veces." },
            ],
            result: { say: "No: solo las longitudes se triplican." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "sem4-cubo-k",
            question: "¿Qué es k?",
            steps: [
              { say: "Llamamos k a la razón de semejanza: cuántas veces más larga es cada longitud.", tex: String.raw`\frac{6}{2} = 3` },
            ],
            result: { say: "k = 3: todo lo que se mide en cm es el triple." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sem4-cubo-cuadrado",
            question: "¿Por qué el área va con k al cuadrado?",
            steps: [
              { say: "Recordamos que un área es largo por ancho: dos longitudes multiplicadas." },
              { say: "Multiplicamos cada una por 3, así que el área se multiplica por 3 · 3.", tex: String.raw`3 \cdot 3 = 9` },
            ],
            result: { say: "Áreas: por k²." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sem4-cubo-cubo",
            question: "¿Por qué el volumen va con k al cubo?",
            steps: [
              { say: "Recordamos que un volumen es largo por ancho por alto: tres longitudes." },
              { say: "Multiplicamos cada una por 3.", tex: String.raw`3 \cdot 3 \cdot 3 = 27` },
              { say: "Lo comprobamos con los volúmenes.", tex: String.raw`2^3 = 8 \qquad 6^3 = 216 \qquad 216 : 8 = 27` },
            ],
            result: { say: "Volúmenes: por k³." },
          },
          {
            id: "sem4-cubo-caben-27",
            question: "¿Por qué caben 27 cubos pequeños?",
            steps: [
              { say: "Contamos cubos pequeños en cada dirección: 3 de largo, 3 de ancho y 3 de alto." },
              { say: "Multiplicamos.", tex: String.raw`3 \cdot 3 \cdot 3 = 27` },
            ],
            result: { say: "Son 3 capas de 9 cubitos." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "sem4-cubo-otras",
            question: "¿Pasa solo con cubos?",
            steps: [
              { say: "Vemos que la regla vale para cualquier par de figuras semejantes." },
              { say: "Ponemos un ejemplo: una esfera de radio doble tiene 4 veces más superficie y 8 veces más volumen." },
            ],
            result: { say: "Longitudes por k, áreas por k², volúmenes por k³, en cualquier figura." },
          },
        ],
      },
    ],
  },

  /* 4 · Teorema de la altura: segmentos 4 y 9 → h = 6. */
  {
    id: "e4e-semejanza-altura",
    setId: "e4e-semejanza",
    index: 8,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "sem4-alt-dibujo",
            question: "¿Qué es la altura sobre la hipotenusa?",
            steps: [
              { say: "Trazamos desde el ángulo recto una perpendicular a la hipotenusa." },
              { say: "Vemos que corta la hipotenusa en dos trozos: aquí de 4 y de 9 cm." },
            ],
            result: { say: "Es el segmento del ángulo recto a la hipotenusa, perpendicular a ella." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "sem4-alt-semejantes",
            question: "¿Por qué los dos triángulos son semejantes?",
            steps: [
              { say: "Vemos que los dos tienen un ángulo recto, el que forma la altura." },
              { say: "Comprobamos que comparten también otro ángulo con el triángulo grande." },
              { say: "Usamos que con dos ángulos iguales el tercero también lo es." },
            ],
            result: { say: "Tienen los mismos ángulos: son semejantes." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sem4-alt-proporcion",
            question: "¿Por qué h/4 = 9/h?",
            steps: [
              { say: "Emparejamos los catetos: en un triángulo, h y 4; en el otro, 9 y h." },
              { say: "Igualamos las razones: en triángulos semejantes, los lados son proporcionales." },
            ],
            result: { say: "La altura hace de cateto en los dos triángulos." },
          },
          {
            id: "sem4-alt-en-cruz",
            question: "¿Qué es multiplicar en cruz?",
            steps: [
              { say: "Multiplicamos los dos lados por 4h para quitar los denominadores.", tex: String.raw`\frac{h}{4} \cdot 4h = \frac{9}{h} \cdot 4h` },
              { say: "Simplificamos.", tex: String.raw`h \cdot h = 9 \cdot 4 \to h^2 = 36` },
            ],
            result: { say: "Cada numerador por el denominador del otro lado." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sem4-alt-raiz",
            question: "¿Por qué no vale −6?",
            steps: [
              { say: "Hacemos la raíz de 36: 6 o −6." },
              { say: "Descartamos −6 porque una longitud no puede ser negativa." },
            ],
            result: { say: "La altura mide 6 cm." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "sem4-alt-comprobar",
            question: "¿Cómo compruebo que h = 6?",
            steps: [
              { say: "Calculamos los catetos del triángulo grande con Pitágoras en cada mitad.", tex: String.raw`\sqrt{4^2 + 6^2} = \sqrt{52} \qquad \sqrt{9^2 + 6^2} = \sqrt{117}` },
              { say: "Comprobamos Pitágoras en el grande, con hipotenusa 13.", tex: String.raw`52 + 117 = 169 = 13^2` },
            ],
            result: { say: "Cuadra: el triángulo grande es rectángulo y h = 6." },
          },
        ],
      },
    ],
  },

  /* 5 · Mapa 1:50 000: 7 cm → 3,5 km; 2 cm² → 50 ha. */
  {
    id: "e4e-semejanza-mapa",
    setId: "e4e-semejanza",
    index: 9,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "sem4-mapa-dos-cosas",
            question: "¿Por qué la distancia y la superficie se calculan distinto?",
            steps: [
              { say: "Vemos que la distancia es una longitud y la superficie es un área." },
              { say: "Recordamos que las áreas cambian con la escala al cuadrado." },
            ],
            result: { say: "Longitudes: por la escala. Áreas: por la escala al cuadrado." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "sem4-mapa-km",
            question: "¿Cómo se pasa de 350 000 cm a km?",
            steps: [
              { say: "Pasamos a metros dividiendo entre 100.", tex: String.raw`350\,000 : 100 = 3\,500\ \text{m}` },
              { say: "Pasamos a km dividiendo entre 1 000.", tex: String.raw`3\,500 : 1\,000 = 3{,}5\ \text{km}` },
            ],
            result: { say: "1 km son 100 000 cm: 350 000 cm son 3,5 km." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sem4-mapa-al-cuadrado",
            question: "¿Por qué la escala al cuadrado?",
            steps: [
              { say: "Imaginamos 1 cm² del mapa: un cuadrado de 1 cm de lado." },
              { say: "Calculamos su lado real: 50 000 cm. Su área real es lado por lado.", tex: String.raw`50\,000 \cdot 50\,000 = 50\,000^2` },
            ],
            result: { say: "Cada cm² del mapa son 50 000² cm² reales." },
          },
          {
            id: "sem4-mapa-potencia",
            question: "¿Cómo sale 5 · 10⁹?",
            steps: [
              { say: "Escribimos 50 000 como potencia de 10.", tex: String.raw`50\,000 = 5 \cdot 10^4` },
              { say: "Elevamos al cuadrado.", tex: String.raw`(5 \cdot 10^4)^2 = 25 \cdot 10^8` },
              { say: "Multiplicamos por 2.", tex: String.raw`2 \cdot 25 \cdot 10^8 = 50 \cdot 10^8 = 5 \cdot 10^9` },
            ],
            result: { say: "La superficie real son 5 · 10⁹ cm²." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sem4-mapa-10000",
            question: "¿Por qué 1 m² son 10 000 cm²?",
            steps: [
              { say: "Dibujamos 1 m² como un cuadrado de 100 cm de lado." },
              { say: "Calculamos su área en cm².", tex: String.raw`100 \cdot 100 = 10\,000` },
            ],
            result: { say: "Al pasar de unidades de área, el factor también va al cuadrado." },
          },
          {
            id: "sem4-mapa-ha",
            question: "¿Cómo se llega a 50 ha?",
            steps: [
              { say: "Pasamos a m².", tex: String.raw`5 \cdot 10^9 : 10^4 = 5 \cdot 10^5 = 500\,000\ \text{m}^2` },
              { say: "Pasamos a hectáreas.", tex: String.raw`500\,000 : 10\,000 = 50` },
            ],
            result: { say: "El terreno mide 50 ha." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "sem4-mapa-campos",
            question: "¿Cuánto es 50 ha, para hacerme una idea?",
            steps: [
              { say: "Comparamos con un campo de fútbol, que tiene unos 7 000 m²." },
              { say: "Dividimos.", tex: String.raw`500\,000 : 7\,000 \approx 71` },
            ],
            result: { say: "Unos 70 campos de fútbol." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-semejanza-foto",
    setId: "e4e-semejanza",
    index: 2,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sem4-foto-1a",
            question: "¿Por qué 180 y no 1,80?",
            steps: [
              { say: "Pasamos todo a centímetros para comparar con la foto." },
            ],
            result: { say: "La escala es 1 : 20." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sem4-foto-2a",
            question: "¿Por qué vale la misma escala?",
            steps: [
              { say: "Comprobamos que los dos están en la misma foto: se han reducido igual." },
            ],
            result: { say: "Iván mide 170 cm." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-semejanza-pozo",
    setId: "e4e-semejanza",
    index: 5,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sem4-pozo-1a",
            question: "¿Por qué son semejantes?",
            steps: [
              { say: "Comprobamos que los dos tienen un ángulo recto y comparten el ángulo de la visual en el borde." },
            ],
            result: { say: "Dos ángulos iguales bastan." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sem4-pozo-2a",
            question: "¿Qué lado va con cuál?",
            steps: [
              { say: "Emparejamos los lados verticales entre sí y los horizontales entre sí." },
            ],
            result: { say: "p con 1,6 y 1,5 con 0,6." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sem4-pozo-3a",
            question: "¿Tiene sentido?",
            steps: [
              { say: "Comparamos: el triángulo del pozo es 2,5 veces el de fuera, porque 1,5 : 0,6 = 2,5." },
            ],
            result: { say: "1,6 · 2,5 = 4 m." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-semejanza-charco",
    setId: "e4e-semejanza",
    index: 6,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sem4-charco-1a",
            question: "¿Por qué son iguales los ángulos?",
            steps: [
              { say: "Recordamos que en un espejo el rayo sale con el mismo ángulo con el que llega." },
            ],
            result: { say: "Triángulos semejantes." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sem4-charco-2a",
            question: "¿Por qué 12 va con h?",
            steps: [
              { say: "Emparejamos los elementos del mismo triángulo: el árbol y su distancia al charco." },
            ],
            result: { say: "h/12 = 1,60/2,5." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sem4-charco-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos la razón: 12 : 2,5 = 4,8." },
              { say: "Multiplicamos 1,60 · 4,8 = 7,68." },
            ],
            result: { say: "Coincide." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-semejanza-lampara",
    setId: "e4e-semejanza",
    index: 7,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sem4-lampara-1a",
            question: "¿Por qué el cociente de distancias?",
            steps: [
              { say: "Vemos que los rayos salen de un punto: es una homotecia de centro la lámpara." },
              { say: "Pasamos 1,8 m a 180 cm." },
            ],
            result: { say: "Razón 6." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sem4-lampara-2a",
            question: "¿Y el área de la sombra?",
            steps: [
              { say: "Elevamos la razón al cuadrado para las áreas: 36 veces mayor." },
            ],
            result: { say: "8 100 cm²." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-semejanza-tronco",
    setId: "e4e-semejanza",
    index: 10,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sem4-tronco-1a",
            question: "¿Por qué completar la pirámide?",
            steps: [
              { say: "Sabemos calcular el volumen de una pirámide, no el del tronco directamente: lo vemos como resta de dos." },
            ],
            result: { say: "Pirámide grande − pirámide pequeña." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sem4-tronco-2a",
            question: "¿Cómo sale 180?",
            steps: [
              { say: "Quitamos el denominador: H = 2H − 180, y despejamos." },
            ],
            result: { say: "La pequeña mide 90 cm de alto." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sem4-tronco-3a",
            question: "¿Por qué entre 3?",
            steps: [
              { say: "Aplicamos la fórmula de la pirámide: un tercio de base por altura." },
            ],
            result: { say: "864 000 y 108 000." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sem4-tronco-4a",
            question: "¿Cómo paso a m³?",
            steps: [
              { say: "Dividimos entre un millón, porque un metro cúbico tiene un millón de centímetros cúbicos." },
            ],
            result: { say: "0,756 m³." },
          },
        ],
      },
    ],
  },
];
