import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º ESO: dudas de alumno de cada ejercicio del cuaderno `e1e-naturales`
 * (`src/components/lesson/notebook/ejercicios/eso1/NaturalesEjercicios.tsx`). Una entrada por ejercicio, con `index`
 * desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1E_NATURALES: ExerciseDoubts[] = [
  // 1 · Redondear 4 768 a las centenas → 4 800.
  {
    id: "e1e-naturales-redondear",
    setId: "e1e-naturales",
    index: 0,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "nat1-red-centenas",
            question: "¿Cuál es la cifra de las centenas?",
            steps: [
              { say: "Contamos desde la derecha: unidades, decenas, centenas." },
              { say: "En 4 768 nos queda: 8 unidades, 6 decenas, 7 centenas." },
            ],
            result: { say: "La cifra de las centenas es el 7." },
          },
          {
            id: "nat1-red-por-que-6",
            question: "¿Por qué miramos el 6 y no el 7?",
            steps: [
              { say: "Dejamos el 7 en su sitio y miramos la cifra de su derecha." },
              { say: "Esa cifra nos dice si estamos más cerca de la centena de arriba o de la de abajo." },
            ],
            result: { say: "Se mira siempre la cifra siguiente a la que redondeamos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "nat1-red-subir",
            question: "¿Por qué con 5 o más se sube?",
            steps: [
              { say: "Vemos que 4 750 está justo en el medio de 4 700 y 4 800." },
              { say: "Como 4 768 pasa de la mitad, nos quedamos con 4 800." },
            ],
            result: { say: "De 5 en adelante ya estamos en la mitad de arriba." },
          },
          {
            id: "nat1-red-ceros",
            question: "¿Por qué el 68 se convierte en 00?",
            steps: [
              { say: "Redondeamos a las centenas: por detrás solo dejamos ceros." },
            ],
            result: { say: "Al redondear, las cifras de la derecha pasan a ser ceros." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "nat1-red-distancias",
            question: "¿Cómo veo que está más cerca de 4 800?",
            steps: [
              { say: "Calculamos lo que falta hasta 4 800.", tex: String.raw`4\,800 - 4\,768 = 32` },
              { say: "Calculamos lo que sobra desde 4 700.", tex: String.raw`4\,768 - 4\,700 = 68` },
            ],
            result: { say: "32 es menos que 68: está más cerca de 4 800." },
          },
        ],
      },
    ],
  },

  // 2 · El tren: 386 − 129 + 57 = 314.
  {
    id: "e1e-naturales-tren",
    setId: "e1e-naturales",
    index: 1,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "nat1-tren-restar",
            question: "¿Por qué restamos los que bajan?",
            steps: [
              { say: "Pensamos que los que bajan ya no están en el tren: hay menos gente." },
            ],
            result: { say: "Bajar es quitar: restamos." },
          },
          {
            id: "nat1-tren-llevar",
            question: "¿Cómo se hace 386 − 129?",
            steps: [
              { say: "Empezamos por las unidades: a 6 no le podemos quitar 9, así que pedimos una decena.", tex: String.raw`16 - 9 = 7` },
              { say: "En las decenas nos queda 7 en lugar de 8.", tex: String.raw`7 - 2 = 5` },
              { say: "Restamos las centenas.", tex: String.raw`3 - 1 = 2` },
            ],
            result: { say: "Nos queda 257." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "nat1-tren-sumar",
            question: "¿Cómo sale 314?",
            steps: [
              { say: "Sumamos las unidades: 7 + 7 = 14; escribimos 4 y nos llevamos 1." },
              { say: "Sumamos las decenas con la que nos llevamos: 5 + 5 + 1 = 11; escribimos 1 y nos llevamos 1." },
              { say: "Sumamos las centenas: 2 + 1 = 3." },
            ],
            result: { say: "257 + 57 = 314." },
          },
          {
            id: "nat1-tren-orden",
            question: "¿Importa el orden?",
            steps: [
              { say: "Probamos al revés: primero sumamos los que suben y luego restamos.", tex: String.raw`386 + 57 - 129 = 314` },
            ],
            result: { say: "Sale lo mismo." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "nat1-tren-deshacer",
            question: "¿Por qué la comprobación resta 57 y suma 129?",
            steps: [
              { say: "Deshacemos lo que pasó: los 57 que subieron vuelven a bajar." },
              { say: "Hacemos que los 129 que bajaron vuelvan a subir." },
              { say: "Si nos sale 386, la cuenta estaba bien." },
            ],
            result: { say: "Lo contrario de sumar es restar, y al revés." },
          },
        ],
      },
    ],
  },

  // 3 · 1 350 caramelos en bolsas de 24 → 56 bolsas, sobran 6.
  {
    id: "e1e-naturales-caramelos",
    setId: "e1e-naturales",
    index: 2,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "nat1-car-dividir",
            question: "¿Por qué dividimos?",
            steps: [
              { say: "Hacemos grupos iguales de 24: eso es repartir, y repartir es dividir." },
            ],
            result: { say: "Dividimos el total entre lo que lleva cada bolsa." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "nat1-car-56",
            question: "¿Cómo se llega a 56?",
            steps: [
              { say: "Probamos con 50 bolsas.", tex: String.raw`24 \cdot 50 = 1\,200` },
              { say: "Nos faltan 150 caramelos; en ellos caben 6 bolsas más.", tex: String.raw`24 \cdot 6 = 144` },
              { say: "Sumamos las bolsas.", tex: String.raw`50 + 6 = 56` },
            ],
            result: { say: "Caben 56 bolsas." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "nat1-car-resto",
            question: "¿Por qué el resto tiene que ser menor que 24?",
            steps: [
              { say: "Pensamos: si sobraran 24 o más, podríamos llenar otra bolsa." },
            ],
            result: { say: "Si el resto llega a 24, aún cabe otra bolsa." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "nat1-car-prueba",
            question: "¿Para qué sirve la prueba?",
            steps: [
              { say: "Juntamos las bolsas llenas y los que sobran: tenemos que recuperar todos los caramelos.", tex: String.raw`1\,344 + 6 = 1\,350` },
            ],
            result: { say: "Si sale el número de partida, la división está bien." },
          },
        ],
      },
    ],
  },

  // 4 · 18 − 3 · (7 − 2) + 12 : 4 = 6.
  {
    id: "e1e-naturales-orden",
    setId: "e1e-naturales",
    index: 3,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "nat1-ord-parentesis",
            question: "¿Por qué el paréntesis va primero?",
            steps: [
              { say: "Usamos el paréntesis para decir «esto se hace antes»." },
              { say: "Calculamos lo de dentro.", tex: String.raw`7 - 2 = 5` },
            ],
            result: { say: "Lo de dentro de un paréntesis se hace siempre primero." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "nat1-ord-multiplicar",
            question: "¿Por qué no hacemos 18 − 3 primero?",
            steps: [
              { say: "Seguimos la regla: multiplicaciones y divisiones antes que sumas y restas." },
              { say: "Si restáramos primero, nos saldría otro número, y estaría mal.", tex: String.raw`(18 - 3) \cdot 5 = 75` },
            ],
            result: { say: "El 3 va pegado al paréntesis: primero 3 · 5." },
          },
          {
            id: "nat1-ord-cuentas",
            question: "¿De dónde salen el 15 y el 3?",
            steps: [
              { say: "Multiplicamos.", tex: String.raw`3 \cdot 5 = 15` },
              { say: "Dividimos.", tex: String.raw`12 : 4 = 3` },
            ],
            result: { say: "Nos queda 18 − 15 + 3." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "nat1-ord-izquierda",
            question: "¿Por qué de izquierda a derecha?",
            steps: [
              { say: "Hacemos primero 18 − 15 = 3 y luego sumamos 3: nos da 6." },
              { say: "Si sumáramos primero 15 + 3, restaríamos 18 y nos daría 0, que está mal." },
            ],
            result: { say: "Sumas y restas seguidas se hacen en orden, de izquierda a derecha." },
          },
        ],
      },
    ],
  },

  // 5 · Vuelta: 100 − (36 + 50) = 14.
  {
    id: "e1e-naturales-vuelta",
    setId: "e1e-naturales",
    index: 4,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "nat1-vue-camisetas",
            question: "¿Por qué multiplicamos?",
            steps: [
              { say: "Sumamos 12 tres veces, una por camiseta: es más rápido multiplicar.", tex: String.raw`12 + 12 + 12 = 3 \cdot 12 = 36` },
            ],
            result: { say: "Las camisetas cuestan 36 €." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "nat1-vue-pantalones",
            question: "¿Cómo sale 50?",
            steps: [
              { say: "Multiplicamos el precio por el número de pantalones.", tex: String.raw`2 \cdot 25 = 50` },
            ],
            result: { say: "Los pantalones cuestan 50 €." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "nat1-vue-parentesis",
            question: "¿Por qué el paréntesis en 100 − (36 + 50)?",
            steps: [
              { say: "Sumamos primero todo lo que se gasta: 86 €." },
              { say: "Restamos esa cantidad del billete." },
              { say: "Sin paréntesis, haríamos 100 − 36 + 50 = 114, y estaría mal." },
            ],
            result: { say: "El paréntesis obliga a sumar los gastos antes de restar." },
          },
          {
            id: "nat1-vue-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Sumamos lo gastado y la vuelta.", tex: String.raw`86 + 14 = 100` },
            ],
            result: { say: "Da el billete entero: está bien." },
          },
        ],
      },
    ],
  },

  // 6 · 47 · 21 ≈ 1 000; exacto 987.
  {
    id: "e1e-naturales-estimar",
    setId: "e1e-naturales",
    index: 5,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "nat1-est-para-que",
            question: "¿Para qué estimar si luego lo calculamos?",
            steps: [
              { say: "Estimamos para saber más o menos cuánto tiene que dar." },
              { say: "Si luego nos sale algo muy distinto, sabemos que nos hemos equivocado." },
            ],
            result: { say: "La estimación sirve para detectar errores." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "nat1-est-redondeo",
            question: "¿Por qué 47 se redondea a 50 y 21 a 20?",
            steps: [
              { say: "Miramos las unidades de 47: un 7, que es 5 o más, así que subimos a 50." },
              { say: "Miramos las de 21: un 1, menos de 5, así que bajamos a 20." },
            ],
            result: { say: "Cada uno va a la decena más cercana." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "nat1-est-1000",
            question: "¿Cómo se hace 50 · 20 de cabeza?",
            steps: [
              { say: "Multiplicamos 5 · 2 = 10." },
              { say: "Añadimos los dos ceros: nos queda 1 000." },
            ],
            result: { say: "50 · 20 = 1 000." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "nat1-est-partir",
            question: "¿Por qué se puede partir el 21 en 20 y 1?",
            steps: [
              { say: "Multiplicamos 47 por 21, que es 47 por 20 más 47 por 1." },
              { say: "Lo hacemos así porque multiplicar por 20 y por 1 es fácil.", tex: String.raw`940 + 47 = 987` },
            ],
            result: { say: "Multiplicar por una suma es multiplicar por cada parte y sumar." },
          },
          {
            id: "nat1-est-cerca",
            question: "¿Está bien que 987 no sea 1 000?",
            steps: [
              { say: "Comparamos: 987 está muy cerca de 1 000." },
            ],
            result: { say: "Sí: la estimación era aproximada y el resultado se le parece." },
          },
        ],
      },
    ],
  },
];
