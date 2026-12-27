import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º de ESO: dudas de alumno de cada ejercicio del cuaderno `e2e-pitagoras`
 * (`src/components/lesson/notebook/ejercicios/eso2/PitagorasEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2E_PITAGORAS: ExerciseDoubts[] = [
  /* 0 · Catetos 6 y 8: hipotenusa 10. */
  {
    id: "e2e-pitagoras-hipotenusa",
    setId: "e2e-pitagoras",
    index: 0,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "pit2-hip-nombres",
            question: "¿Qué son los catetos y la hipotenusa?",
            steps: [
              { say: "Llamamos catetos a los dos lados que forman el ángulo recto." },
              { say: "Llamamos hipotenusa al lado de enfrente del ángulo recto: el más largo." },
            ],
            result: { say: "Catetos: 6 y 8. La hipotenusa es la que buscamos." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "pit2-hip-solo-rectangulo",
            question: "¿Vale Pitágoras para cualquier triángulo?",
            steps: [
              { say: "Lo usamos solo cuando el triángulo tiene un ángulo recto." },
              { say: "Vemos que en otro triángulo la igualdad no se cumple." },
            ],
            result: { say: "Solo para triángulos rectángulos." },
          },
          {
            id: "pit2-hip-letras",
            question: "¿Cuál es a, cuál b y cuál c?",
            steps: [
              { say: "Ponemos a sola a un lado: es la hipotenusa." },
              { say: "Ponemos b y c sumando: son los catetos." },
            ],
            result: { say: "La hipotenusa al cuadrado es la suma de los catetos al cuadrado." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pit2-hip-cuadrados",
            question: "¿Por qué 6² es 36 y no 12?",
            steps: [
              { say: "Multiplicamos el número por sí mismo.", tex: String.raw`6^2 = 6 \cdot 6 = 36` },
              { say: "Vemos que 6 · 2 sería otra cosa: el doble." },
            ],
            result: { say: "Al cuadrado es por sí mismo: 36 y 64." },
          },
          {
            id: "pit2-hip-no-sumar-antes",
            question: "¿Puedo sumar 6 + 8 y luego elevar?",
            steps: [
              { say: "Probamos.", tex: String.raw`(6 + 8)^2 = 14^2 = 196` },
              { say: "Vemos que no da 100." },
            ],
            result: { say: "No: primero cada uno al cuadrado y después se suman." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pit2-hip-raiz",
            question: "¿Por qué hacemos la raíz?",
            steps: [
              { say: "Tenemos a² = 100, pero queremos a." },
              { say: "Buscamos el número que multiplicado por sí mismo da 100.", tex: String.raw`10 \cdot 10 = 100` },
            ],
            result: { say: "a = 10." },
          },
          {
            id: "pit2-hip-negativa",
            question: "¿Por qué no −10?",
            steps: [
              { say: "Vemos que −10 · (−10) también da 100." },
              { say: "Pero medimos una longitud, y no hay lados negativos." },
            ],
            result: { say: "Nos quedamos con la positiva: 10 cm." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "pit2-hip-razonable",
            question: "¿Tiene sentido que mida 10?",
            steps: [
              { say: "Vemos que es mayor que cada cateto, como debe ser." },
              { say: "Vemos también que es menor que 6 + 8 = 14." },
            ],
            result: { say: "Sí: 10 está entre 8 y 14." },
          },
        ],
      },
    ],
  },

  /* 1 · Hipotenusa 13 y cateto 5: el otro cateto mide 12. */
  {
    id: "e2e-pitagoras-cateto",
    setId: "e2e-pitagoras",
    index: 1,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "pit2-cat-diferencia",
            question: "¿Qué cambia respecto a calcular la hipotenusa?",
            steps: [
              { say: "Conocemos ahora la hipotenusa y nos falta un cateto." },
              { say: "Usamos la misma fórmula, pero despejamos otra letra." },
            ],
            result: { say: "Mismo teorema, otra incógnita." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "pit2-cat-donde-13",
            question: "¿Por qué el 13 va solo a la izquierda?",
            steps: [
              { say: "Vemos que 13 es la hipotenusa, el lado mayor." },
              { say: "Ponemos la hipotenusa sola y los catetos sumando." },
            ],
            result: { say: "13² = 5² + c²." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pit2-cat-restar",
            question: "¿Por qué restamos?",
            steps: [
              { say: "Calculamos los cuadrados.", tex: String.raw`13^2 = 169 \qquad 5^2 = 25` },
              { say: "Pasamos el 25 al otro lado restando.", tex: String.raw`c^2 = 169 - 25 = 144` },
            ],
            result: { say: "Para un cateto se resta: c² = 144." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pit2-cat-raiz",
            question: "¿Cómo sé que la raíz de 144 es 12?",
            steps: [
              { say: "Probamos 12 por 12.", tex: String.raw`12 \cdot 12 = 144` },
            ],
            result: { say: "c = 12 cm." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "pit2-cat-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Sumamos los cuadrados de los catetos.", tex: String.raw`25 + 144 = 169 = 13^2` },
            ],
            result: { say: "Cuadra: el otro cateto mide 12 cm." },
          },
        ],
      },
    ],
  },

  /* 2 · Lados 7, 24 y 25: sí es rectángulo. */
  {
    id: "e2e-pitagoras-es-rectangulo",
    setId: "e2e-pitagoras",
    index: 4,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "pit2-rect-sin-dibujo",
            question: "¿Cómo sé si es rectángulo sin dibujarlo?",
            steps: [
              { say: "Usamos Pitágoras al revés." },
              { say: "Comprobamos si los lados cumplen la igualdad: si la cumplen, hay ángulo recto." },
            ],
            result: { say: "Se decide con cuentas, no a ojo." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "pit2-rect-mayor",
            question: "¿Por qué el mayor es la posible hipotenusa?",
            steps: [
              { say: "Recordamos que la hipotenusa es siempre el lado más largo." },
              { say: "Tomamos 25, que es el mayor." },
            ],
            result: { say: "Si hay ángulo recto, está enfrente de 25." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pit2-rect-625",
            question: "¿Cómo sale 625?",
            steps: [
              { say: "Multiplicamos 25 por 25.", tex: String.raw`25 \cdot 25 = 625` },
            ],
            result: { say: "25² = 625." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pit2-rect-576",
            question: "¿Cómo sale 576?",
            steps: [
              { say: "Multiplicamos 24 por 24.", tex: String.raw`24 \cdot 24 = 576` },
              { say: "Sumamos 49.", tex: String.raw`49 + 576 = 625` },
            ],
            result: { say: "La suma de los otros dos cuadrados es 625." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "pit2-rect-no-coinciden",
            question: "¿Y si no coincidieran?",
            steps: [
              { say: "Concluimos que no hay ángulo recto." },
              { say: "Lo vemos con 5, 6 y 7: 36 + 25 = 61, que no es 49." },
            ],
            result: { say: "Si no coinciden, el triángulo no es rectángulo." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "pit2-rect-donde-recto",
            question: "¿Dónde está el ángulo recto?",
            steps: [
              { say: "Buscamos el ángulo de enfrente de la hipotenusa, 25." },
              { say: "Vemos que es el que forman los lados de 7 y 24." },
            ],
            result: { say: "Entre los lados de 7 cm y 24 cm." },
          },
        ],
      },
    ],
  },

  /* 3 · Escalera de 5 m con el pie a 1,4 m: llega a 4,8 m. */
  {
    id: "e2e-pitagoras-escalera",
    setId: "e2e-pitagoras",
    index: 5,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "pit2-esc-triangulo",
            question: "¿Dónde está el triángulo?",
            steps: [
              { say: "Vemos que la pared y el suelo forman un ángulo recto." },
              { say: "Cerramos el triángulo con la escalera, que va de uno a otro." },
            ],
            result: { say: "Pared, suelo y escalera forman un triángulo rectángulo." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "pit2-esc-hipotenusa",
            question: "¿Por qué la escalera es la hipotenusa?",
            steps: [
              { say: "Buscamos el lado de enfrente del ángulo recto." },
              { say: "Vemos que es la escalera, que va inclinada." },
            ],
            result: { say: "La escalera, 5 m, es la hipotenusa." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pit2-esc-cuadrado-decimal",
            question: "¿Cómo sale 1,96?",
            steps: [
              { say: "Multiplicamos 14 por 14 sin coma.", tex: String.raw`14 \cdot 14 = 196` },
              { say: "Ponemos dos decimales, uno por cada 1,4.", tex: String.raw`1{,}4^2 = 1{,}96` },
            ],
            result: { say: "1,4² = 1,96." },
          },
          {
            id: "pit2-esc-restar",
            question: "¿Por qué restamos?",
            steps: [
              { say: "Buscamos un cateto, la altura." },
              { say: "Restamos al cuadrado de la hipotenusa el del otro cateto.", tex: String.raw`25 - 1{,}96 = 23{,}04` },
            ],
            result: { say: "h² = 23,04." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pit2-esc-raiz",
            question: "¿Cómo encuentro la raíz de 23,04?",
            steps: [
              { say: "Probamos con 4,8 porque 5 · 5 = 25 se pasa un poco." },
              { say: "Multiplicamos.", tex: String.raw`4{,}8 \cdot 4{,}8 = 23{,}04` },
            ],
            result: { say: "h = 4,8 m." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "pit2-esc-razonable",
            question: "¿Tiene sentido 4,8 m?",
            steps: [
              { say: "Vemos que es menos que los 5 m de la escalera." },
              { say: "Notamos que es casi 5 porque el pie está muy cerca de la pared." },
            ],
            result: { say: "Sí: la escalera está casi vertical." },
          },
        ],
      },
    ],
  },

  /* 4 · Sombras: palo 1,5 m con sombra 2 m, árbol con sombra 12 m → 9 m. */
  {
    id: "e2e-pitagoras-sombra",
    setId: "e2e-pitagoras",
    index: 9,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "pit2-sombra-misma-hora",
            question: "¿Por qué importa que sea a la misma hora?",
            steps: [
              { say: "Vemos que el sol cambia de inclinación a lo largo del día." },
              { say: "Necesitamos la misma inclinación para comparar las sombras." },
            ],
            result: { say: "A la misma hora, los rayos llegan igual de inclinados." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "pit2-sombra-semejantes",
            question: "¿Qué son triángulos semejantes?",
            steps: [
              { say: "Llamamos semejantes a dos triángulos con la misma forma y distinto tamaño." },
              { say: "Vemos que tienen los mismos ángulos." },
            ],
            result: { say: "Uno es una ampliación del otro." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pit2-sombra-correspondientes",
            question: "¿Qué lados se comparan?",
            steps: [
              { say: "Comparamos altura con altura: árbol y palo." },
              { say: "Comparamos sombra con sombra: 12 y 2." },
            ],
            result: { say: "Cada lado con el que ocupa su mismo lugar en el otro triángulo." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pit2-sombra-seis-veces",
            question: "¿Por qué la altura es también 6 veces mayor?",
            steps: [
              { say: "Calculamos cuántas veces es mayor la sombra.", tex: String.raw`12 : 2 = 6` },
              { say: "Vemos que en una ampliación todo crece igual.", tex: String.raw`6 \cdot 1{,}5 = 9` },
            ],
            result: { say: "El árbol mide 9 m." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "pit2-sombra-pitagoras",
            question: "¿Qué tiene que ver esto con Pitágoras?",
            steps: [
              { say: "Vemos que aquí no usamos Pitágoras, sino semejanza." },
              { say: "Usamos las dos herramientas con triángulos." },
            ],
            result: { say: "Es otro modo de medir con triángulos: la semejanza." },
          },
        ],
      },
    ],
  },

  /* 5 · Rectángulo 4 × 6 con razón 2,5: lados 10 y 15, área 6,25 veces mayor. */
  {
    id: "e2e-pitagoras-razon-areas",
    setId: "e2e-pitagoras",
    index: 10,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "pit2-razon-que-es",
            question: "¿Qué es la razón de semejanza?",
            steps: [
              { say: "Llamamos razón al número por el que multiplicamos cada lado." },
              { say: "Vemos que 2,5 significa que cada lado mide 2,5 veces más." },
            ],
            result: { say: "Es el número que amplía o reduce la figura." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "pit2-razon-lados",
            question: "¿Cómo se multiplica por 2,5?",
            steps: [
              { say: "Multiplicamos por 2 y sumamos la mitad.", tex: String.raw`4 \cdot 2 + 2 = 10` },
              { say: "Hacemos lo mismo con 6.", tex: String.raw`6 \cdot 2 + 3 = 15` },
            ],
            result: { say: "Lados de 10 cm y 15 cm." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pit2-razon-areas",
            question: "¿Cómo salen las áreas?",
            steps: [
              { say: "Multiplicamos base por altura en el pequeño.", tex: String.raw`4 \cdot 6 = 24` },
              { say: "Multiplicamos en el grande.", tex: String.raw`10 \cdot 15 = 150` },
            ],
            result: { say: "24 cm² y 150 cm²." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pit2-razon-cuadrado",
            question: "¿Por qué el área no crece 2,5 veces?",
            steps: [
              { say: "Vemos que la base se multiplica por 2,5 y la altura también." },
              { say: "Multiplicamos las dos veces.", tex: String.raw`2{,}5 \cdot 2{,}5 = 6{,}25` },
            ],
            result: { say: "El área crece la razón al cuadrado: 6,25 veces." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "pit2-razon-doble",
            question: "¿Y si la razón fuera 2?",
            steps: [
              { say: "Calculamos 2 al cuadrado: 4." },
              { say: "Lo vemos con cuadraditos: al doblar los lados caben 4 cuadrados como el original." },
            ],
            result: { say: "Doble de lado, cuatro veces de área." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-pitagoras-rombo",
    setId: "e2e-pitagoras",
    index: 2,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pit2-rom-mitad",
            question: "¿Por qué la mitad de las diagonales?",
            steps: [
              { say: "Dibujamos el rombo con sus diagonales: se cortan en el centro, cada una por su mitad." },
              { say: "En cada triángulo pequeño tomamos como catetos media diagonal de cada una." },
            ],
            result: { say: "Los catetos miden 0,5 dm y 1,2 dm." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pit2-rom-recto",
            question: "¿Cómo sé que el ángulo es recto?",
            steps: [
              { say: "Recordamos que en un rombo las diagonales son perpendiculares." },
            ],
            result: { say: "Por eso los cuatro triángulos son rectángulos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pit2-rom-raiz",
            question: "¿Cómo sé que la raíz de 1,69 es 1,3?",
            steps: [
              { say: "Comprobamos al revés: 1,3 · 1,3 = 1,69." },
              { say: "También vemos que 169 = 13 · 13." },
            ],
            result: { say: "La raíz es exacta: 1,3." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-pitagoras-mapa",
    setId: "e2e-pitagoras",
    index: 3,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pit2-map-escala",
            question: "¿Qué significa 1 : 9 000 000?",
            steps: [
              { say: "Leemos el primer número como la medida en el mapa y el segundo como la real." },
              { say: "Usamos la misma unidad en los dos: 1 cm del mapa son 9 000 000 cm reales." },
            ],
            result: { say: "La realidad es 9 millones de veces mayor." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pit2-map-multiplicar",
            question: "¿Por qué multiplicamos?",
            steps: [
              { say: "Pasamos del mapa, pequeño, a la realidad, grande: el número tiene que crecer." },
            ],
            result: { say: "Del mapa a la realidad se multiplica por la escala." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pit2-map-km",
            question: "¿Por qué entre 100 000?",
            steps: [
              { say: "Contamos: 1 m son 100 cm y 1 km son 1 000 m." },
              { say: "Multiplicamos: 100 · 1 000 = 100 000 cm en un kilómetro." },
            ],
            result: { say: "Quitamos cinco ceros para pasar de centímetros a kilómetros." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-pitagoras-diagonal",
    setId: "e2e-pitagoras",
    index: 6,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pit2-dia-hipotenusa",
            question: "¿Por qué la diagonal es la hipotenusa?",
            steps: [
              { say: "Miramos el triángulo: los dos lados del rectángulo forman el ángulo recto." },
              { say: "Vemos que la diagonal queda enfrente del ángulo recto." },
            ],
            result: { say: "El lado opuesto al ángulo recto es la hipotenusa." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pit2-dia-restar",
            question: "¿Por qué ahora se resta?",
            steps: [
              { say: "Buscamos un cateto, no la hipotenusa." },
              { say: "Pasamos el 4² restando al otro lado." },
            ],
            result: { say: "Cateto² = hipotenusa² − otro cateto²." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pit2-dia-raiz",
            question: "¿Cómo compruebo la raíz?",
            steps: [
              { say: "Multiplicamos 4,2 · 4,2 = 17,64." },
            ],
            result: { say: "El otro lado mide 4,2 cm." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "pit2-dia-perimetro",
            question: "¿Por qué dos veces cada lado?",
            steps: [
              { say: "Damos la vuelta al rectángulo: tiene dos lados de 4 cm y dos de 4,2 cm." },
            ],
            result: { say: "P = 8 + 8,4 = 16,4 cm." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-pitagoras-trapecio",
    setId: "e2e-pitagoras",
    index: 7,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pit2-tra-6",
            question: "¿Por qué la base del triángulo es 19 − 13?",
            steps: [
              { say: "Partimos el trapecio en un rectángulo de base 13 y un triángulo." },
              { say: "Restamos a la base grande lo que ocupa el rectángulo." },
            ],
            result: { say: "Al triángulo le quedan 6 dm de base." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pit2-tra-hipo",
            question: "¿Por qué la altura es un cateto?",
            steps: [
              { say: "Vemos que la altura cae perpendicular a la base: forma el ángulo recto con ella." },
            ],
            result: { say: "Altura y base son los catetos; el lado oblicuo, la hipotenusa." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pit2-tra-terna",
            question: "¿Hay un atajo?",
            steps: [
              { say: "Reconocemos la terna 6, 8, 10: es la 3, 4, 5 multiplicada por 2." },
            ],
            result: { say: "Si dos lados encajan en una terna conocida, el tercero sale solo." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-pitagoras-poste",
    setId: "e2e-pitagoras",
    index: 8,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pit2-pos-triangulo",
            question: "¿Dónde está el ángulo recto?",
            steps: [
              { say: "Miramos la esquina entre el suelo y la pared del edificio: la pared es vertical." },
            ],
            result: { say: "El ángulo recto está al pie del edificio." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pit2-pos-cuadrado",
            question: "¿Cómo sale 14,5² = 210,25?",
            steps: [
              { say: "Multiplicamos 145 · 145 = 21 025 y ponemos dos decimales." },
            ],
            result: { say: "14,5² = 210,25." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pit2-pos-raiz",
            question: "¿Cómo encuentro la raíz de 110,25?",
            steps: [
              { say: "Probamos cerca de 10: 10² = 100 y 11² = 121, así que está entre 10 y 11." },
              { say: "Probamos 10,5 · 10,5 = 110,25. Es exacta." },
            ],
            result: { say: "El poste toca la pared a 10,5 m." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-pitagoras-estatuas",
    setId: "e2e-pitagoras",
    index: 11,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pit2-est-por4",
            question: "¿Por qué multiplicamos por 4?",
            steps: [
              { say: "Leemos 1 : 4: cada metro de la réplica son 4 metros de la original." },
            ],
            result: { say: "La original mide 4 veces más." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pit2-est-dividir",
            question: "¿Por qué dividimos 46 entre 1,2?",
            steps: [
              { say: "Buscamos cuántas veces es mayor la original que la pequeña." },
              { say: "Calculamos 46 : 1,2 = 38,33…; redondeamos a 38." },
            ],
            result: { say: "La original es unas 38 veces mayor." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pit2-est-escala",
            question: "¿Por qué la escala empieza por 1?",
            steps: [
              { say: "Escribimos siempre la escala como 1 : n, para comparar fácilmente." },
              { say: "Cuanto mayor es n, más pequeña nos sale la copia." },
            ],
            result: { say: "1 : 38 es más pequeña que 1 : 4." },
          },
        ],
      },
    ],
  },
];
