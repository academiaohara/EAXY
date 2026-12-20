import type { ExerciseDoubts } from "../doubts";

/**
 * 4.º ESO: dudas de alumno de cada ejercicio del cuaderno `e4e-reales`
 * (`src/components/lesson/notebook/ejercicios/eso4/RealesEjercicios.tsx`). Una entrada por ejercicio, con `index`
 * desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E4E_REALES: ExerciseDoubts[] = [
  // 1 · Clasificar −5, 3/7, √16, √2, π, 0,333…
  {
    id: "e4e-reales-clasificar",
    setId: "e4e-reales",
    index: 0,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "rea4-clas-conjuntos",
            question: "¿Qué tipos de números hay?",
            steps: [
              { say: "Llamamos naturales a los de contar: 1, 2, 3…" },
              { say: "Añadimos los negativos y el 0 y nos quedan los enteros." },
              { say: "Llamamos racionales a los que se escriben como fracción de enteros." },
              { say: "Llamamos irracionales a los que no: tienen infinitas cifras decimales sin periodo." },
            ],
            result: { say: "Naturales dentro de enteros, enteros dentro de racionales; irracionales aparte. Todos juntos son los reales." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "rea4-clas-raiz16",
            question: "¿Una raíz puede ser un número natural?",
            steps: [
              { say: "Calculamos la raíz: 4 · 4 = 16.", tex: String.raw`\sqrt{16} = 4` },
              { say: "Vemos que el resultado es 4, un natural; lo que importa es el número, no cómo está escrito." },
            ],
            result: { say: "Sí: la raíz de 16 es 4, natural." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rea4-clas-0333",
            question: "¿Por qué 0,333… es racional si tiene infinitas cifras?",
            steps: [
              { say: "Vemos que sus cifras se repiten: es periódico." },
              { say: "Lo escribimos como fracción.", tex: String.raw`0{,}333\ldots = \frac{1}{3}` },
            ],
            result: { say: "Los decimales periódicos son racionales: se pueden escribir como fracción." },
          },
          {
            id: "rea4-clas-menos5",
            question: "¿−5 no es también racional?",
            steps: [
              { say: "Lo escribimos como fracción y vemos que sí.", tex: String.raw`-5 = \frac{-5}{1}` },
              { say: "Lo clasificamos en el grupo más pequeño en el que está: entero." },
            ],
            result: { say: "Sí: todo entero es racional; se dice el conjunto más concreto." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rea4-clas-pi",
            question: "¿π no es 3,14?",
            steps: [
              { say: "Usamos 3,14 como aproximación, pero π sigue: 3,14159265…" },
              { say: "Notamos que sus cifras no se acaban nunca ni se repiten en bloque." },
            ],
            result: { say: "3,14 es solo una aproximación; π es irracional." },
          },
          {
            id: "rea4-clas-raiz2",
            question: "¿Cómo sé que la raíz de 2 es irracional?",
            steps: [
              { say: "Buscamos un número que al cuadrado dé 2: está entre 1,4 y 1,5.", tex: String.raw`1{,}4^2 = 1{,}96 \qquad 1{,}5^2 = 2{,}25` },
              { say: "Vemos que 2 no es un cuadrado perfecto, así que su raíz no es exacta ni periódica." },
            ],
            result: { say: "La raíz de un natural que no es cuadrado perfecto es irracional." },
          },
        ],
      },
    ],
  },

  // 2 · √2 en la recta con regla y compás.
  {
    id: "e4e-reales-raiz2-recta",
    setId: "e4e-reales",
    index: 1,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rea4-recta-cuadrado",
            question: "¿Para qué un cuadrado?",
            steps: [
              { say: "Buscamos un segmento que mida exactamente raíz de 2." },
              { say: "Usamos que la diagonal de un cuadrado de lado 1 mide eso." },
            ],
            result: { say: "El cuadrado nos da un segmento de longitud exacta raíz de 2." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rea4-recta-pitagoras",
            question: "¿Por qué la diagonal se calcula con Pitágoras?",
            steps: [
              { say: "Vemos que la diagonal parte el cuadrado en dos triángulos rectángulos." },
              { say: "Tomamos los lados como catetos y la diagonal como hipotenusa.", tex: String.raw`d^2 = 1^2 + 1^2 = 2` },
            ],
            result: { say: "La diagonal es la hipotenusa." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rea4-recta-compas",
            question: "¿Por qué el compás lleva la diagonal a la recta?",
            steps: [
              { say: "Abrimos el compás con la longitud de la diagonal." },
              { say: "Giramos desde el 0: todos los puntos del arco están a la misma distancia." },
              { say: "Nos quedamos con el punto donde el arco corta la recta: está a raíz de 2 del 0." },
            ],
            result: { say: "El compás conserva la distancia: el corte es raíz de 2." },
          },
          {
            id: "rea4-recta-regla",
            question: "¿No vale medir 1,41 con la regla?",
            steps: [
              { say: "Medimos 1,41 y nos quedamos cerca, pero no exactos." },
              { say: "Con el compás conseguimos el punto exacto." },
            ],
            result: { say: "La regla da una aproximación; el compás, el punto exacto." },
          },
        ],
      },
    ],
  },

  // 3 · ∛(x²) = x^(2/3); 8^(2/3) = 4.
  {
    id: "e4e-reales-potencias",
    setId: "e4e-reales",
    index: 4,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rea4-pot-indice-abajo",
            question: "¿Por qué el índice va abajo?",
            steps: [
              { say: "Probamos con la raíz cuadrada: buscamos un exponente que, multiplicado por 2, dé 1.", tex: String.raw`\left(a^{1/2}\right)^2 = a^{1} = a` },
              { say: "Vemos que a elevado a 1/2 hace lo mismo que la raíz cuadrada." },
            ],
            result: { say: "La raíz n-ésima es elevar a 1/n." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rea4-pot-aplicar",
            question: "¿Cuál es m y cuál es n aquí?",
            steps: [
              { say: "Leemos el índice de la raíz: n = 3." },
              { say: "Leemos el exponente de dentro: m = 2.", tex: String.raw`x^{2/3}` },
            ],
            result: { say: "El de dentro arriba, el índice abajo." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rea4-pot-raiz-primero",
            question: "¿Por qué hacemos antes la raíz?",
            steps: [
              { say: "Hacemos la raíz cúbica de 8 primero: nos sale 2, pequeño.", tex: String.raw`\sqrt[3]{8} = 2` },
              { say: "Elevamos al cuadrado.", tex: String.raw`2^2 = 4` },
              { say: "Si lo hacemos al revés nos queda la raíz cúbica de 64: también da 4, pero con números grandes.", tex: String.raw`\sqrt[3]{64} = 4` },
            ],
            result: { say: "Da igual el orden; con la raíz primero las cuentas son más fáciles." },
          },
        ],
      },
    ],
  },

  // 4 · √72 = 6√2; ∛54 = 3∛2.
  {
    id: "e4e-reales-extraer",
    setId: "e4e-reales",
    index: 5,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rea4-ext-descomponer",
            question: "¿Cómo sale 72 = 2³ · 3²?",
            steps: [
              { say: "Dividimos entre 2 tres veces.", tex: String.raw`72 \to 36 \to 18 \to 9` },
              { say: "Dividimos el 9 entre 3 dos veces.", tex: String.raw`9 \to 3 \to 1` },
            ],
            result: { say: "Tres doses y dos treses: 72 = 2³ · 3²." },
          },
          {
            id: "rea4-ext-parejas",
            question: "¿Por qué de dos en dos?",
            steps: [
              { say: "Usamos que la raíz cuadrada de un cuadrado es el número.", tex: String.raw`\sqrt{2^2} = 2` },
              { say: "Sacamos fuera cada pareja de factores iguales como uno solo." },
            ],
            result: { say: "En la raíz cuadrada salen las parejas." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rea4-ext-sacar",
            question: "¿Por qué queda un 2 dentro?",
            steps: [
              { say: "Sacamos la pareja de doses como un 2 y la de treses como un 3." },
              { say: "Nos sobra un 2 sin pareja, que se queda dentro.", tex: String.raw`\sqrt{2^2 \cdot 3^2 \cdot 2} = 2 \cdot 3\,\sqrt{2}` },
            ],
            result: { say: "Lo que no forma pareja se queda dentro." },
          },
          {
            id: "rea4-ext-comprobar",
            question: "¿Cómo compruebo que 6√2 es la raíz de 72?",
            steps: [
              { say: "Elevamos al cuadrado.", tex: String.raw`(6\sqrt{2})^2 = 36 \cdot 2 = 72` },
            ],
            result: { say: "Da 72: está bien." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rea4-ext-cubica",
            question: "¿Por qué en la cúbica de tres en tres?",
            steps: [
              { say: "Usamos que la raíz cúbica deshace un cubo.", tex: String.raw`\sqrt[3]{3^3} = 3` },
              { say: "Descomponemos 54 y vemos tres treses y un 2.", tex: String.raw`54 = 2 \cdot 27 = 2 \cdot 3^3` },
            ],
            result: { say: "El índice dice cuántos factores iguales hacen falta para sacar uno." },
          },
        ],
      },
    ],
  },

  // 5 · 2√12 − √27 + √75 = 6√3.
  {
    id: "e4e-reales-sumar",
    setId: "e4e-reales",
    index: 8,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "rea4-sum-no-juntar",
            question: "¿Por qué no se pueden sumar las raíces tal cual?",
            steps: [
              { say: "Comprobamos con un ejemplo que no se pueden juntar los números de dentro.", tex: String.raw`\sqrt{9} + \sqrt{16} = 3 + 4 = 7 \qquad \sqrt{25} = 5` },
              { say: "Solo podemos sumar raíces iguales, como sumamos 2x + 3x." },
            ],
            result: { say: "Hay que conseguir la misma raíz en todos los términos." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "rea4-sum-12",
            question: "¿Por qué 12 = 4 · 3?",
            steps: [
              { say: "Buscamos un cuadrado perfecto que divida a 12: el 4." },
              { say: "Sacamos su raíz.", tex: String.raw`\sqrt{12} = \sqrt{4 \cdot 3} = 2\sqrt{3}` },
              { say: "Multiplicamos por el 2 de delante.", tex: String.raw`2 \cdot 2\sqrt{3} = 4\sqrt{3}` },
            ],
            result: { say: "2raíz de 12 = 4raíz de 3." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rea4-sum-27-75",
            question: "¿Cómo sé qué cuadrado buscar en 27 y 75?",
            steps: [
              { say: "Probamos los cuadrados 4, 9, 16, 25… hasta que uno divida." },
              { say: "Vemos que 27 = 9 · 3 y 75 = 25 · 3.", tex: String.raw`\sqrt{9 \cdot 3} = 3\sqrt{3} \qquad \sqrt{25 \cdot 3} = 5\sqrt{3}` },
            ],
            result: { say: "Buscamos el cuadrado más grande que divida al número." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rea4-sum-semejantes",
            question: "¿Por qué ahora sí se pueden sumar?",
            steps: [
              { say: "Vemos que los tres llevan raíz de 3: son semejantes." },
              { say: "Operamos los números de delante.", tex: String.raw`4 - 3 + 5 = 6` },
            ],
            result: { say: "Con la misma raíz se suman los coeficientes, como 4x − 3x + 5x = 6x." },
          },
        ],
      },
    ],
  },

  // 6 · 6/√3 = 2√3; 1/(√5 − 2) = √5 + 2.
  {
    id: "e4e-reales-racionalizar",
    setId: "e4e-reales",
    index: 9,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "rea4-rac-que-es",
            question: "¿Qué significa racionalizar?",
            steps: [
              { say: "Quitamos las raíces del denominador sin cambiar el valor de la fracción." },
            ],
            result: { say: "Racionalizar es dejar el denominador sin raíces." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "rea4-rac-misma-raiz",
            question: "¿Por qué multiplicamos por raíz de 3?",
            steps: [
              { say: "Multiplicamos raíz de 3 por sí misma y la raíz desaparece.", tex: String.raw`\sqrt{3} \cdot \sqrt{3} = 3` },
              { say: "Lo hacemos arriba y abajo para no cambiar el valor." },
            ],
            result: { say: "Una raíz cuadrada por sí misma da el número de dentro." },
          },
          {
            id: "rea4-rac-simplificar",
            question: "¿Cómo sale 2√3?",
            steps: [
              { say: "Dividimos el 6 entre el 3 de abajo.", tex: String.raw`\frac{6\sqrt{3}}{3} = 2\sqrt{3}` },
            ],
            result: { say: "6 : 3 = 2, y la raíz se queda." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rea4-rac-conjugado",
            question: "¿Qué es el conjugado y por qué no basta con multiplicar por raíz de 5?",
            steps: [
              { say: "Llamamos conjugado a la misma expresión con el signo del medio cambiado: raíz de 5 + 2." },
              { say: "Probamos multiplicando solo por raíz de 5 y vemos que no se van las raíces.", tex: String.raw`(\sqrt{5} - 2)\sqrt{5} = 5 - 2\sqrt{5}` },
            ],
            result: { say: "Con una resta abajo hace falta el conjugado." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rea4-rac-suma-diferencia",
            question: "¿Por qué abajo queda 5 − 4?",
            steps: [
              { say: "Usamos suma por diferencia: cuadrado del primero menos cuadrado del segundo.", tex: String.raw`(\sqrt{5} - 2)(\sqrt{5} + 2) = (\sqrt{5})^2 - 2^2` },
              { say: "Calculamos.", tex: String.raw`5 - 4 = 1` },
            ],
            result: { say: "Los términos con raíz se anulan y queda 1." },
          },
          {
            id: "rea4-rac-comprobar",
            question: "¿Cómo compruebo el resultado?",
            steps: [
              { say: "Calculamos con decimales los dos lados.", tex: String.raw`\frac{1}{2{,}236 - 2} \approx 4{,}24 \qquad 2{,}236 + 2 \approx 4{,}24` },
            ],
            result: { say: "Coinciden: el resultado es correcto." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-reales-racional-o-no",
    setId: "e4e-reales",
    index: 2,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rea4-racional-o-no-1a",
            question: "¿Por qué la diagonal es lado por raíz de 2?",
            steps: [
              { say: "Aplicamos Pitágoras al triángulo de dos lados iguales: d² = l² + l² = 2l²." },
            ],
            result: { say: "d = l · raíz de 2." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rea4-racional-o-no-2a",
            question: "¿9 pi no es un número?",
            steps: [
              { say: "Sí, pero comprobamos que multiplicar un irracional por un entero no lo vuelve racional." },
            ],
            result: { say: "9π es irracional." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rea4-racional-o-no-3a",
            question: "¿Por qué 81?",
            steps: [
              { say: "Restamos 1 681 − 1 600 = 81, un cuadrado perfecto." },
            ],
            result: { say: "La raíz es 9." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-reales-extraer",
    setId: "e4e-reales",
    index: 3,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rea4-extraer-1a",
            question: "¿Por qué buscamos cubos?",
            steps: [
              { say: "Comprobamos el índice de la raíz: es 3, así que salen los factores elevados a 3." },
            ],
            result: { say: "54 = 2 · 27 = 2 · 3³." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rea4-extraer-2a",
            question: "¿Para qué reescribimos?",
            steps: [
              { say: "Separamos lo que puede salir de lo que no, para verlo claro." },
            ],
            result: { say: "Cubos: 3³ y x³." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rea4-extraer-3a",
            question: "¿Por qué el 2 y una x se quedan?",
            steps: [
              { say: "Vemos que no forman un cubo: no podemos sacarlos." },
            ],
            result: { say: "Quedan dentro: 2x." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-reales-cuadrado-50",
    setId: "e4e-reales",
    index: 6,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rea4-cuadrado-50-1a",
            question: "¿Por qué 25 · 2?",
            steps: [
              { say: "Buscamos el mayor cuadrado que divide a 50: 25." },
            ],
            result: { say: "La raíz de 25 sale como 5." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rea4-cuadrado-50-2a",
            question: "¿Por qué raíz de 2 por raíz de 2 es 2?",
            steps: [
              { say: "Multiplicamos las raíces: raíz de 4, que es 2." },
            ],
            result: { say: "La diagonal sale entera: 10 cm." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-reales-sumar",
    setId: "e4e-reales",
    index: 7,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rea4-sumar-1a",
            question: "¿Cómo sale 3 raíz de 2?",
            steps: [
              { say: "Escribimos 18 = 9 · 2 y sacamos la raíz de 9, que es 3." },
            ],
            result: { say: "Igual con 25, 4 y 16." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rea4-sumar-2a",
            question: "¿Por qué ahora se pueden sumar?",
            steps: [
              { say: "Comprobamos que todos tienen la misma raíz, raíz de 2: se suman como 3a + 5a." },
            ],
            result: { say: "Radicales semejantes." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-reales-racionalizar-cubica",
    setId: "e4e-reales",
    index: 10,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rea4-racionalizar-cubica-1a",
            question: "¿Por qué raíz cúbica de 4 y no de 2?",
            steps: [
              { say: "Probamos con raíz cúbica de 2: nos daría raíz cúbica de 4, que no es exacta." },
              { say: "Necesitamos 2³ dentro: nos faltan dos doses." },
            ],
            result: { say: "Multiplicamos por raíz cúbica de 2²." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rea4-racionalizar-cubica-2a",
            question: "¿Por qué arriba también?",
            steps: [
              { say: "Multiplicamos arriba y abajo por lo mismo para no cambiar el valor de la fracción." },
            ],
            result: { say: "Es como multiplicar por 1." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rea4-racionalizar-cubica-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos con la calculadora: 6 : 1,26 y 3 · 1,587 dan los dos unos 4,76." },
            ],
            result: { say: "Coinciden." },
          },
        ],
      },
    ],
  },
];
