import type { ExerciseDoubts } from "../doubts";

/**
 * 3.º ESO: dudas de alumno de cada ejercicio del cuaderno `e3e-progresiones`
 * (`src/components/lesson/notebook/ejercicios/eso3/ProgresionesEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E3E_PROGRESIONES: ExerciseDoubts[] = [
  // 1 · 3, 7, 11, 15… → aₙ = 4n − 1, a₂₀ = 79.
  {
    id: "e3e-progresiones-aritmetica",
    setId: "e3e-progresiones",
    index: 0,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "pro3-ari-termino-general",
            question: "¿Qué es el término general?",
            steps: [
              { say: "Buscamos una fórmula que nos dé cualquier término sabiendo su posición n." },
              { say: "Así calculamos el término 20 sin escribir los 19 anteriores." },
            ],
            result: { say: "Es la «receta» que da el término n-ésimo." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "pro3-ari-diferencia",
            question: "¿Cómo sé que es aritmética?",
            steps: [
              { say: "Restamos cada término menos el anterior.", tex: String.raw`7 - 3 = 4 \qquad 11 - 7 = 4 \qquad 15 - 11 = 4` },
              { say: "Vemos que siempre sale lo mismo: se suma siempre 4." },
            ],
            result: { say: "Diferencia constante: progresión aritmética con d = 4." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pro3-ari-n-menos-1",
            question: "¿Por qué n − 1 y no n?",
            steps: [
              { say: "Contamos los saltos: del primero al segundo hay 1, del primero al tercero hay 2." },
              { say: "Vemos que al término n se llega con n − 1 saltos.", tex: String.raw`a_3 = 3 + 2 \cdot 4 = 11` },
            ],
            result: { say: "Hay un salto menos que la posición." },
          },
          {
            id: "pro3-ari-simplificar",
            question: "¿Cómo sale 4n − 1?",
            steps: [
              { say: "Quitamos el paréntesis.", tex: String.raw`3 + 4n - 4` },
              { say: "Juntamos los números.", tex: String.raw`4n - 1` },
            ],
            result: { say: "aₙ = 4n − 1." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pro3-ari-comprobar",
            question: "¿Cómo compruebo la fórmula?",
            steps: [
              { say: "Damos n = 1 y n = 2.", tex: String.raw`4 \cdot 1 - 1 = 3 \qquad 4 \cdot 2 - 1 = 7` },
            ],
            result: { say: "Salen los primeros términos: la fórmula está bien." },
          },
        ],
      },
    ],
  },

  // 2 · 2, 6, 18, 54… → r = 3, aₙ = 2 · 3ⁿ⁻¹, a₆ = 486.
  {
    id: "e3e-progresiones-geometrica",
    setId: "e3e-progresiones",
    index: 1,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pro3-geo-razon",
            question: "¿Cómo sé que es geométrica y no aritmética?",
            steps: [
              { say: "Restamos y vemos que la diferencia cambia.", tex: String.raw`6 - 2 = 4 \qquad 18 - 6 = 12` },
              { say: "Dividimos y vemos que el cociente es siempre el mismo.", tex: String.raw`6 : 2 = 3 \qquad 18 : 6 = 3 \qquad 54 : 18 = 3` },
            ],
            result: { say: "Se multiplica siempre por 3: geométrica de razón 3." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pro3-geo-potencia",
            question: "¿Por qué aparece una potencia?",
            steps: [
              { say: "Multiplicamos por 3 en cada salto: varios saltos son varias veces por 3." },
              { say: "Escribimos esas multiplicaciones repetidas como potencia.", tex: String.raw`a_4 = 2 \cdot 3 \cdot 3 \cdot 3 = 2 \cdot 3^3` },
            ],
            result: { say: "La potencia cuenta cuántas veces multiplicamos por la razón." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pro3-geo-243",
            question: "¿Cuánto es 3⁵?",
            steps: [
              { say: "Multiplicamos 3 cinco veces.", tex: String.raw`3 \cdot 3 \cdot 3 \cdot 3 \cdot 3 = 243` },
              { say: "Multiplicamos por 2.", tex: String.raw`2 \cdot 243 = 486` },
            ],
            result: { say: "a₆ = 486." },
          },
          {
            id: "pro3-geo-no-6",
            question: "¿Por qué el exponente es 5 si piden el sexto?",
            steps: [
              { say: "Usamos n − 1 = 6 − 1 = 5: del primero al sexto hay cinco saltos." },
            ],
            result: { say: "Igual que en las aritméticas: un salto menos que la posición." },
          },
        ],
      },
    ],
  },

  // 3 · a₃ = 10, a₈ = 25 → d = 3, a₁ = 4.
  {
    id: "e3e-progresiones-dos-terminos",
    setId: "e3e-progresiones",
    index: 2,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pro3-dos-saltos",
            question: "¿Por qué cinco saltos?",
            steps: [
              { say: "Restamos las posiciones.", tex: String.raw`8 - 3 = 5` },
              { say: "Contamos para comprobarlo: del 3 al 4, al 5, al 6, al 7 y al 8." },
            ],
            result: { say: "Del tercero al octavo hay 5 saltos de d." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pro3-dos-despejar",
            question: "¿Cómo sale d = 3?",
            steps: [
              { say: "Restamos 10 a los dos lados.", tex: String.raw`15 = 5d` },
              { say: "Dividimos entre 5.", tex: String.raw`d = 3` },
            ],
            result: { say: "En 5 saltos se ha subido 15, así que cada salto es 3." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pro3-dos-retroceder",
            question: "¿Por qué restamos 2d?",
            steps: [
              { say: "Contamos los saltos del primero al tercero: dos." },
              { say: "Vamos hacia atrás, así que restamos.", tex: String.raw`10 - 2 \cdot 3 = 4` },
            ],
            result: { say: "a₁ = 4." },
          },
          {
            id: "pro3-dos-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Escribimos la progresión desde 4 sumando 3.", tex: String.raw`4,\ 7,\ 10,\ 13,\ 16,\ 19,\ 22,\ 25` },
              { say: "Vemos que el tercero es 10 y el octavo 25." },
            ],
            result: { say: "Cuadra con los datos." },
          },
        ],
      },
    ],
  },

  // 4 · 1 + 2 + … + 100 = 5 050.
  {
    id: "e3e-progresiones-gauss",
    setId: "e3e-progresiones",
    index: 3,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pro3-gauss-parejas",
            question: "¿Por qué todas las parejas suman 101?",
            steps: [
              { say: "Avanzamos uno por la izquierda y retrocedemos uno por la derecha." },
              { say: "Vemos que lo que gana un número lo pierde el otro: la suma no cambia." },
            ],
            result: { say: "Cada pareja suma lo mismo que la primera: 101." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pro3-gauss-50",
            question: "¿Por qué se divide entre 2?",
            steps: [
              { say: "Formamos parejas con los 100 números: nos salen 50 parejas.", tex: String.raw`100 : 2 = 50` },
              { say: "Multiplicamos lo que suma cada pareja por el número de parejas." },
            ],
            result: { say: "El 2 sale de contar parejas." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pro3-gauss-cuenta",
            question: "¿Cómo sale 5 050?",
            steps: [
              { say: "Multiplicamos 101 por 50.", tex: String.raw`101 \cdot 50 = 5\,050` },
            ],
            result: { say: "La suma es 5 050." },
          },
          {
            id: "pro3-gauss-otras",
            question: "¿Sirve para otras sumas?",
            steps: [
              { say: "Aplicamos lo mismo a cualquier progresión aritmética: primero más último, por número de términos, entre 2.", tex: String.raw`S_n = \frac{(a_1 + a_n) \cdot n}{2}` },
            ],
            result: { say: "Sí, para cualquier progresión aritmética." },
          },
        ],
      },
    ],
  },

  // 5 · La hucha: 5, 7, 9… 10 semanas → 140 €.
  {
    id: "e3e-progresiones-hucha",
    setId: "e3e-progresiones",
    index: 4,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pro3-hucha-reconocer",
            question: "¿Cómo sé que es aritmética?",
            steps: [
              { say: "Leemos «2 € más que la anterior»: sumamos siempre la misma cantidad." },
              { say: "Escribimos las primeras semanas.", tex: String.raw`5,\ 7,\ 9,\ 11,\ \ldots` },
            ],
            result: { say: "Se suma siempre 2: aritmética con d = 2." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pro3-hucha-9",
            question: "¿Por qué por 9 y no por 10?",
            steps: [
              { say: "Contamos los saltos de la semana 1 a la 10: nueve." },
              { say: "Calculamos.", tex: String.raw`5 + 9 \cdot 2 = 5 + 18 = 23` },
            ],
            result: { say: "La décima semana se ahorran 23 €." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pro3-hucha-no-230",
            question: "¿No es 23 · 10?",
            steps: [
              { say: "Vemos que no todas las semanas se ahorran 23 €: al principio son 5 €." },
              { say: "Usamos la fórmula de la suma, que hace la media del primero y el último.", tex: String.raw`\frac{5 + 23}{2} = 14 \qquad 14 \cdot 10 = 140` },
            ],
            result: { say: "Son 140 €: diez semanas a una media de 14 €." },
          },
        ],
      },
    ],
  },

  // 6 · Pelota 128 cm, razón 3/4 → 54 cm.
  {
    id: "e3e-progresiones-pelota",
    setId: "e3e-progresiones",
    index: 5,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pro3-pel-geometrica",
            question: "¿Por qué es geométrica?",
            steps: [
              { say: "Leemos «3/4 de la altura anterior»: multiplicamos cada vez por 3/4." },
            ],
            result: { say: "Multiplicar siempre por lo mismo: geométrica de razón 3/4." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pro3-pel-96",
            question: "¿Cómo se calculan los 3/4 de 128?",
            steps: [
              { say: "Dividimos entre 4 y multiplicamos por 3.", tex: String.raw`128 : 4 = 32 \qquad 32 \cdot 3 = 96` },
              { say: "Repetimos con 96.", tex: String.raw`96 : 4 = 24 \qquad 24 \cdot 3 = 72` },
            ],
            result: { say: "Primer bote 96 cm, segundo 72 cm." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pro3-pel-54",
            question: "¿Cómo sale 54?",
            steps: [
              { say: "Aplicamos lo mismo a 72.", tex: String.raw`72 : 4 = 18 \qquad 18 \cdot 3 = 54` },
            ],
            result: { say: "Tras el tercer bote, 54 cm." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "pro3-pel-cubo",
            question: "¿Por qué al cubo?",
            steps: [
              { say: "Multiplicamos por 3/4 tres veces, una por bote.", tex: String.raw`\left(\frac{3}{4}\right)^3 = \frac{27}{64}` },
              { say: "Multiplicamos por 128.", tex: String.raw`128 : 64 = 2 \qquad 2 \cdot 27 = 54` },
            ],
            result: { say: "El exponente es el número de botes." },
          },
          {
            id: "pro3-pel-para",
            question: "¿Llega a pararse la pelota?",
            steps: [
              { say: "Vemos que cada bote es más pequeño, pero en la fórmula nunca llega a 0." },
              { say: "En la realidad la vemos pararse cuando los botes son tan pequeños que no se notan." },
            ],
            result: { say: "Matemáticamente se acerca a 0 sin llegar." },
          },
        ],
      },
    ],
  },
];
