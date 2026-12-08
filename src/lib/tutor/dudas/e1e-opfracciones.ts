import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º ESO: dudas de alumno de cada ejercicio del cuaderno `e1e-opfracciones`
 * (`src/components/lesson/notebook/ejercicios/eso1/OpFraccionesEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1E_OPFRACCIONES: ExerciseDoubts[] = [
  /* 0 · 3/8 + 2/8 = 5/8. */
  {
    id: "e1e-opfracciones-mismo",
    setId: "e1e-opfracciones",
    index: 0,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "opf1-mis-numeradores",
            question: "¿Por qué solo se suman los de arriba?",
            steps: [
              { say: "Leemos el denominador: dice en cuántos trozos partimos la unidad, aquí 8." },
              { say: "Leemos el numerador: cuántos trozos cogemos. Juntamos 3 trozos y 2 trozos.", tex: String.raw`3 + 2 = 5` },
            ],
            result: { say: "Sumamos trozos del mismo tamaño: cambia cuántos hay, no su tamaño." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "opf1-mis-no-16",
            question: "¿Por qué no se suman también los 8?",
            steps: [
              { say: "Probamos a sumarlos: nos daría 5/16." },
              { say: "Vemos que 5/16 es menos que 3/8, y al sumar no podemos tener menos que al principio.", tex: String.raw`\frac{3}{8} = \frac{6}{16}` },
            ],
            result: { say: "El denominador no se suma: los trozos siguen siendo octavos." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "opf1-mis-simplificar",
            question: "¿Se puede simplificar 5/8?",
            steps: [{ say: "Buscamos un número que divida a 5 y a 8 a la vez: no hay ninguno, salvo el 1." }],
            result: { say: "No: 5/8 ya es irreducible." },
          },
        ],
      },
    ],
  },

  /* 1 · 2/3 + 1/4 = 11/12. */
  {
    id: "e1e-opfracciones-distinto",
    setId: "e1e-opfracciones",
    index: 1,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "opf1-dis-por-que-comun",
            question: "¿Por qué no se pueden sumar directamente?",
            steps: [
              { say: "Vemos que un tercio y un cuarto son trozos de distinto tamaño." },
              { say: "Necesitamos partirlos en trozos iguales para poder contarlos juntos." },
            ],
            result: { say: "Solo sumamos trozos del mismo tamaño: buscamos un denominador común." },
          },
          {
            id: "opf1-dis-mcm",
            question: "¿Cómo se calcula el m.c.m. de 3 y 4?",
            steps: [
              { say: "Escribimos múltiplos de cada uno.", tex: String.raw`3,\ 6,\ 9,\ 12 \qquad 4,\ 8,\ 12` },
              { say: "Buscamos el primero que se repite: 12." },
            ],
            result: { say: "El m.c.m. es 12." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "opf1-dis-8-12",
            question: "¿Cómo sale 8/12?",
            steps: [
              { say: "Vemos por cuánto multiplicamos 3 para llegar a 12: por 4." },
              { say: "Multiplicamos arriba y abajo por 4.", tex: String.raw`\frac{2 \cdot 4}{3 \cdot 4} = \frac{8}{12}` },
            ],
            result: { say: "Multiplicamos arriba y abajo por lo mismo: la fracción vale igual." },
          },
          {
            id: "opf1-dis-3-12",
            question: "¿Y 3/12?",
            steps: [{ say: "Multiplicamos 1/4 arriba y abajo por 3, porque 4 · 3 = 12.", tex: String.raw`\frac{1 \cdot 3}{4 \cdot 3} = \frac{3}{12}` }],
            result: { say: "Un cuarto son tres doceavos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "opf1-dis-sumar",
            question: "¿Por qué ahora sí se suman arriba?",
            steps: [{ say: "Ya tenemos los dos en doceavos: sumamos los trozos.", tex: String.raw`8 + 3 = 11` }],
            result: { say: "Mismo denominador: sumamos numeradores.", tex: String.raw`\frac{11}{12}` },
          },
        ],
      },
    ],
  },

  /* 2 · 5/6 − 1/4 = 7/12. */
  {
    id: "e1e-opfracciones-restar",
    setId: "e1e-opfracciones",
    index: 2,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "opf1-res-mcm",
            question: "¿Por qué 12 y no 24?",
            steps: [
              { say: "Multiplicamos 6 · 4 y nos sale 24, que también vale." },
              { say: "Pero buscamos el más pequeño que sirva: 12 ya es múltiplo de 6 y de 4.", tex: String.raw`6,\ 12 \qquad 4,\ 8,\ 12` },
            ],
            result: { say: "Con 24 también sale, pero con números más grandes. El m.c.m. es 12." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "opf1-res-10",
            question: "¿Cómo sale 10/12?",
            steps: [{ say: "Multiplicamos 5/6 arriba y abajo por 2.", tex: String.raw`\frac{5 \cdot 2}{6 \cdot 2} = \frac{10}{12}` }],
            result: { say: "5/6 son 10 doceavos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "opf1-res-7",
            question: "¿Por qué se restan solo los de arriba?",
            steps: [{ say: "Quitamos 3 trozos de 12 de los 10 que teníamos.", tex: String.raw`10 - 3 = 7` }],
            result: { say: "Igual que al sumar: el tamaño del trozo no cambia." },
          },
        ],
      },
    ],
  },

  /* 3 · 2/3 · 3/5 = 6/15 = 2/5. */
  {
    id: "e1e-opfracciones-multiplicar",
    setId: "e1e-opfracciones",
    index: 3,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "opf1-mul-sin-comun",
            question: "¿Por qué aquí no hace falta denominador común?",
            steps: [
              { say: "Recordamos que el denominador común lo necesitamos para sumar y restar." },
              { say: "Para multiplicar, multiplicamos directamente arriba con arriba y abajo con abajo." },
            ],
            result: { say: "Multiplicar es más sencillo: no hace falta igualar denominadores." },
          },
          {
            id: "opf1-mul-significado",
            question: "¿Qué significa multiplicar fracciones?",
            steps: [
              { say: "Leemos 2/3 · 3/5 como «2/3 de 3/5»: cogemos una parte de una parte." },
              { say: "Por eso nos sale más pequeño que las dos fracciones." },
            ],
            result: { say: "Es calcular la fracción de una fracción." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "opf1-mul-simplificar",
            question: "¿Por qué entre 3?",
            steps: [
              { say: "Buscamos un número que divida a 6 y a 15: el 3." },
              { say: "Dividimos los dos.", tex: String.raw`6 : 3 = 2 \qquad 15 : 3 = 5` },
            ],
            result: { say: "Simplificamos dividiendo arriba y abajo por el mismo número." },
          },
          {
            id: "opf1-mul-antes",
            question: "¿Se puede simplificar antes de multiplicar?",
            steps: [
              { say: "Vemos un 3 arriba y un 3 abajo.", tex: String.raw`\frac{2 \cdot 3}{3 \cdot 5}` },
              { say: "Los tachamos y nos queda 2/5 directamente." },
            ],
            result: { say: "Sí: así nos ahorramos números grandes." },
          },
        ],
      },
    ],
  },

  /* 4 · 3/4 : 1/8 = 6. */
  {
    id: "e1e-opfracciones-dividir",
    setId: "e1e-opfracciones",
    index: 4,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "opf1-div-inversa",
            question: "¿Qué es la fracción inversa?",
            steps: [{ say: "Damos la vuelta a la fracción: el de arriba pasa abajo.", tex: String.raw`\frac{1}{8} \to \frac{8}{1}` }],
            result: { say: "La inversa de 1/8 es 8/1, que es 8." },
          },
          {
            id: "opf1-div-por-que",
            question: "¿Por qué dividir es multiplicar por la inversa?",
            steps: [
              { say: "Pensamos en números: dividir entre 2 es lo mismo que coger la mitad, multiplicar por 1/2." },
              { say: "Con fracciones hacemos igual: dividir entre 1/8 es multiplicar por 8." },
            ],
            result: { say: "Dividir y multiplicar por la inversa dan siempre lo mismo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "opf1-div-24",
            question: "¿De dónde sale 24/4?",
            steps: [
              { say: "Multiplicamos arriba con arriba y abajo con abajo.", tex: String.raw`\frac{3 \cdot 8}{4 \cdot 1} = \frac{24}{4}` },
              { say: "Dividimos.", tex: String.raw`24 : 4 = 6` },
            ],
            result: { say: "Sale 6." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "opf1-div-mas-grande",
            question: "¿Cómo puede salir más grande al dividir?",
            steps: [
              { say: "Preguntamos cuántas veces cabe 1/8 en 3/4." },
              { say: "Como 1/8 es un trozo pequeño, nos cabe muchas veces: 3/4 son 6/8.", tex: String.raw`\frac{3}{4} = \frac{6}{8}` },
            ],
            result: { say: "Al dividir entre algo menor que 1, el resultado crece." },
          },
        ],
      },
    ],
  },

  /* 5 · La paga de Ana: 1 − (1/3 + 1/4) = 5/12 → 10 €. */
  {
    id: "e1e-opfracciones-paga",
    setId: "e1e-opfracciones",
    index: 5,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "opf1-pag-sumar",
            question: "¿Por qué sumamos las dos fracciones?",
            steps: [{ say: "Juntamos todo lo que se gasta: cine y merienda." }],
            result: { say: "Sumamos para saber cuánto gasta en total: 7/12." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "opf1-pag-uno",
            question: "¿Por qué la paga entera es 12/12?",
            steps: [
              { say: "Pensamos la paga como una unidad entera: 1." },
              { say: "Lo escribimos en doceavos para restar.", tex: String.raw`1 = \frac{12}{12}` },
            ],
            result: { say: "Doce doceavos son la paga completa." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "opf1-pag-euros",
            question: "¿Cómo se calcula 5/12 de 24?",
            steps: [
              { say: "Dividimos 24 en 12 partes: cada parte es 2 €.", tex: String.raw`24 : 12 = 2` },
              { say: "Cogemos 5 partes.", tex: String.raw`5 \cdot 2 = 10` },
            ],
            result: { say: "Le quedan 10 €." },
          },
          {
            id: "opf1-pag-comprobar",
            question: "¿Cómo compruebo los 10 €?",
            steps: [
              { say: "Calculamos lo que gasta: 1/3 de 24 son 8 € y 1/4 son 6 €." },
              { say: "Restamos.", tex: String.raw`24 - 8 - 6 = 10` },
            ],
            result: { say: "Sale 10 € también: está bien." },
          },
        ],
      },
    ],
  },
];
