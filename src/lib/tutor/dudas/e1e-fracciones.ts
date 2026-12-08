import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º ESO: dudas de alumno de cada ejercicio del cuaderno `e1e-fracciones`
 * (`src/components/lesson/notebook/ejercicios/eso1/FraccionesEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1E_FRACCIONES: ExerciseDoubts[] = [
  {
    id: "e1e-fracciones-chocolate",
    setId: "e1e-fracciones",
    index: 0,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "frac1e-choc-que-es",
            question: "¿Qué es una fracción?",
            steps: [{ say: "Partimos algo en trozos iguales y cogemos algunos: la fracción dice cuántos cogemos de cuántos hay." }],
            result: { say: "Una fracción es «tantos trozos de tantos»." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "frac1e-choc-abajo",
            question: "¿Por qué el 12 va abajo?",
            steps: [{ say: "Ponemos abajo, en el denominador, en cuántos trozos iguales está partido el todo." }],
            result: { say: "El de abajo dice el total de trozos: 12 onzas." },
          },
          {
            id: "frac1e-choc-iguales",
            question: "¿Importa que las onzas sean iguales?",
            steps: [{ say: "Pensamos en trozos de distinto tamaño: comerse 5 no diría cuánta tableta es." }],
            result: { say: "Sí: las fracciones solo funcionan con trozos iguales." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "frac1e-choc-arriba",
            question: "¿Qué indica el número de arriba?",
            steps: [{ say: "Ponemos arriba, en el numerador, los trozos que cogemos: las 5 onzas que se come Ana." }],
            result: { say: "El de arriba cuenta los trozos que nos interesan." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "frac1e-choc-resto",
            question: "¿Por qué la parte que queda también es sobre 12?",
            steps: [{ say: "Vemos que la tableta sigue partida en 12 onzas: solo cambian las que quedan, 7." }],
            result: { say: "El denominador no cambia: siguen siendo doceavos." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "frac1e-choc-uno",
            question: "¿Por qué 12/12 es 1?",
            steps: [{ say: "Cogemos los 12 trozos de 12: tenemos la tableta entera." }],
            result: { say: "Cuando arriba y abajo son iguales, la fracción vale 1." },
          },
          {
            id: "frac1e-choc-sumar",
            question: "¿Por qué no se suman también los de abajo?",
            steps: [{ say: "Sumamos trozos del mismo tamaño: 5 doceavos y 7 doceavos son 12 doceavos. El tamaño del trozo no cambia." }],
            result: { say: "Con el mismo denominador, solo se suman los de arriba." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "frac1e-choc-mas-mitad",
            question: "¿Se ha comido más o menos de la mitad?",
            steps: [{ say: "Calculamos la mitad de 12, que es 6, y comparamos con 5." }],
            result: { say: "Menos de la mitad: 5 es menos que 6." },
          },
        ],
      },
    ],
  },
  {
    id: "e1e-fracciones-cantidad",
    setId: "e1e-fracciones",
    index: 1,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "frac1e-cant-de",
            question: "¿Qué significa «3/4 de 20»?",
            steps: [{ say: "Partimos los 20 € en 4 partes iguales y cogemos 3 de ellas." }],
            result: { say: "Es una parte de los 20 €, menor que 20." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "frac1e-cant-entre-4",
            question: "¿Por qué se divide entre 4?",
            steps: [{ say: "Hacemos lo que dice el denominador: partir en 4 trozos iguales." }],
            result: { say: "Cada cuarto de 20 € son 5 €." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "frac1e-cant-por-3",
            question: "¿Por qué ahora se multiplica por 3?",
            steps: [{ say: "Cogemos 3 de esos trozos de 5 €, como dice el numerador." }],
            result: { say: "Tres trozos de 5 € son 15 €." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "frac1e-cant-orden",
            question: "¿Da igual multiplicar primero?",
            steps: [{ say: "Probamos al revés: multiplicamos 3 por 20 y luego dividimos entre 4.", tex: String.raw`60 : 4 = 15` }],
            result: { say: "Sí: sale lo mismo." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "frac1e-cant-sobra",
            question: "¿Cuánto le queda a Lucía?",
            steps: [{ say: "Restamos lo gastado.", tex: String.raw`20 - 15 = 5` }],
            result: { say: "Le quedan 5 €, un cuarto." },
          },
        ],
      },
    ],
  },
  {
    id: "e1e-fracciones-decimal",
    setId: "e1e-fracciones",
    index: 2,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "frac1e-dec-mayor",
            question: "¿Puede una fracción ser mayor que 1?",
            steps: [{ say: "Vemos que 7/4 son 7 trozos y cada unidad solo tiene 4: nos hace falta más de una unidad." }],
            result: { say: "Sí: cuando arriba es mayor que abajo, pasa de 1." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "frac1e-dec-separar",
            question: "¿Por qué 4/4 es una unidad entera?",
            steps: [{ say: "Juntamos 4 cuartos y completamos el todo." }],
            result: { say: "4/4 = 1, y nos sobran 3/4." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "frac1e-dec-dividir",
            question: "¿Cómo se divide 7 entre 4?",
            steps: [
              { say: "Dividimos: cabe 1 vez y sobran 3." },
              { say: "Ponemos coma y seguimos: 30 entre 4 da 7 y sobran 2; 20 entre 4 da 5.", tex: String.raw`7 : 4 = 1{,}75` },
            ],
            result: { say: "Sale 1,75." },
          },
          {
            id: "frac1e-dec-075",
            question: "¿Por qué 3/4 es 0,75?",
            steps: [{ say: "Pensamos en euros: tres cuartos de euro son 75 céntimos." }],
            result: { say: "3/4 = 0,75, así que 1 + 3/4 = 1,75." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "frac1e-dec-recta",
            question: "¿Cómo se sitúa en la recta?",
            steps: [{ say: "Partimos cada unidad en 4 trozos y contamos 7 trozos desde el 0: pasamos el 1 y nos quedamos a 3 trozos." }],
            result: { say: "Queda entre 1 y 2, más cerca del 2." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "frac1e-dec-otro",
            question: "¿Y 5/4?",
            steps: [{ say: "Dividimos 5 entre 4.", tex: String.raw`5 : 4 = 1{,}25` }],
            result: { say: "1,25: una unidad y un cuarto." },
          },
        ],
      },
    ],
  },
  {
    id: "e1e-fracciones-equivalentes",
    setId: "e1e-fracciones",
    index: 3,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "frac1e-eq-que-es",
            question: "¿Qué son fracciones equivalentes?",
            steps: [{ say: "Comparamos dos fracciones que representan la misma cantidad, aunque tengan números distintos." }],
            result: { say: "Equivalentes: valen lo mismo." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "frac1e-eq-cruz",
            question: "¿Qué se multiplica con qué en cruz?",
            steps: [{ say: "Multiplicamos el de arriba de una por el de abajo de la otra: 6 por 12 y 8 por 9." }],
            result: { say: "Si los dos productos coinciden, son equivalentes." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "frac1e-eq-simplificar",
            question: "¿Qué es simplificar?",
            steps: [{ say: "Dividimos arriba y abajo entre el mismo número: la fracción vale lo mismo con números más pequeños." }],
            result: { say: "Simplificar es dejar la fracción más sencilla." },
          },
          {
            id: "frac1e-eq-mcd",
            question: "¿Qué es el m.c.d.?",
            steps: [{ say: "Buscamos el mayor número que divide a los dos: 6 y 8 se pueden dividir entre 2, y no entre nada mayor." }],
            result: { say: "El máximo común divisor de 6 y 8 es 2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "frac1e-eq-por-3",
            question: "¿Por qué la segunda entre 3?",
            steps: [{ say: "Buscamos el mayor número que divide a 9 y a 12: es 3." }],
            result: { say: "El m.c.d. de 9 y 12 es 3." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "frac1e-eq-dibujo",
            question: "¿Cómo se ve en el dibujo?",
            steps: [{ say: "Partimos dos barras iguales en 8 y en 12 trozos y pintamos 6 y 9: llegan hasta el mismo punto." }],
            result: { say: "Más trozos pero más pequeños: la misma parte pintada." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "frac1e-eq-otra",
            question: "¿Hay más fracciones iguales a 3/4?",
            steps: [{ say: "Multiplicamos arriba y abajo por el mismo número.", tex: String.raw`\frac{3}{4} = \frac{12}{16} = \frac{15}{20}` }],
            result: { say: "Sí, infinitas." },
          },
        ],
      },
    ],
  },
  {
    id: "e1e-fracciones-ordenar",
    setId: "e1e-fracciones",
    index: 4,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "frac1e-ord-dificil",
            question: "¿Por qué no se pueden comparar tal cual?",
            steps: [{ say: "Vemos que los trozos son de distinto tamaño: tercios, quintos y décimos." }],
            result: { say: "Para comparar, los trozos tienen que ser iguales." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "frac1e-ord-mcm",
            question: "¿Cómo se calcula el m.c.m. de 3, 5 y 10?",
            steps: [{ say: "Buscamos el número más pequeño que está en la tabla de los tres: 30." }],
            result: { say: "30 se puede dividir entre 3, entre 5 y entre 10." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "frac1e-ord-por-10",
            question: "¿Por qué la primera se multiplica por 10?",
            steps: [{ say: "Dividimos 30 entre el denominador, 3, y nos da 10: es lo que falta hasta 30." }],
            result: { say: "Multiplicamos arriba y abajo por 10.", tex: String.raw`\frac{2 \cdot 10}{3 \cdot 10} = \frac{20}{30}` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "frac1e-ord-numeradores",
            question: "¿Por qué ahora basta mirar arriba?",
            steps: [{ say: "Vemos que todas son treintavos: gana la que tiene más trozos." }],
            result: { say: "Con el mismo denominador, mayor numerador, mayor fracción." },
          },
          {
            id: "frac1e-ord-decimal",
            question: "¿Se puede hacer con decimales?",
            steps: [{ say: "Dividimos cada una.", tex: String.raw`0{,}6 \qquad 0{,}666\ldots \qquad 0{,}7` }],
            result: { say: "Sí, y sale el mismo orden." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "frac1e-ord-mayor",
            question: "¿Cuál es la mayor?",
            steps: [{ say: "Miramos el final de la lista: 7/10, que son 21 de 30." }],
            result: { say: "La mayor es 7/10." },
          },
        ],
      },
    ],
  },
  {
    id: "e1e-fracciones-clase",
    setId: "e1e-fracciones",
    index: 5,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "frac1e-clase-resto",
            question: "¿Qué significa «el resto»?",
            steps: [{ say: "Quitamos de la clase los de autobús y los que van andando: los que quedan van en bici." }],
            result: { say: "El resto es lo que falta para llegar a 30." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "frac1e-clase-12",
            question: "¿Cómo salen 12?",
            steps: [{ say: "Partimos 30 en 5 grupos de 6 y cogemos 2.", tex: String.raw`2 \cdot 6 = 12` }],
            result: { say: "12 alumnos en autobús." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "frac1e-clase-10",
            question: "¿Por qué un tercio de 30 es 10?",
            steps: [{ say: "Dividimos 30 entre 3." }],
            result: { say: "10 alumnos andando." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "frac1e-clase-restar",
            question: "¿Por qué restamos y no sumamos fracciones?",
            steps: [{ say: "Trabajamos ya con alumnos, no con fracciones: de 30 quitamos 12 y 10." }],
            result: { say: "Con personas la cuenta es más sencilla." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "frac1e-clase-fraccion",
            question: "¿Por qué la fracción es 8/30?",
            steps: [{ say: "Ponemos arriba los que van en bici y abajo el total de la clase." }],
            result: { say: "8 de 30, que simplificada es 4/15." },
          },
          {
            id: "frac1e-clase-comprobar",
            question: "¿Cómo lo compruebo con fracciones?",
            steps: [{ say: "Sumamos las fracciones de autobús y andando con denominador 15.", tex: String.raw`\frac{6}{15} + \frac{5}{15} + \frac{4}{15} = \frac{15}{15}` }],
            result: { say: "Las tres partes suman la clase entera." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "frac1e-clase-mas",
            question: "¿Qué medio usan más alumnos?",
            steps: [{ say: "Comparamos 12, 10 y 8." }],
            result: { say: "En autobús." },
          },
        ],
      },
    ],
  },
];
