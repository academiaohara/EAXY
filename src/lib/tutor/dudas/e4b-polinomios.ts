import type { ExerciseDoubts } from "../doubts";

/**
 * 4.º ESO: dudas de alumno de cada ejercicio del cuaderno `e4b-polinomios`
 * (`src/components/lesson/notebook/ejercicios/eso4b/PolinomiosEjercicios.tsx`). Una entrada por ejercicio, con `index`
 * desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E4B_POLINOMIOS: ExerciseDoubts[] = [
  /* 0 · División: (2x³ + 3x² − 5) : (x² + 1) → C = 2x + 3, R = −2x − 8. */
  {
    id: "e4b-polinomios-division",
    setId: "e4b-polinomios",
    index: 0,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "pol4-div-hueco",
            question: "¿Falta el término en x?",
            steps: [
              { say: "Miramos el dividendo: no tiene término en x, así que lo pensamos como 0x.", tex: String.raw`2x^3 + 3x^2 + 0x - 5` },
              { say: "Lo tenemos en cuenta para colocar bien las columnas al restar." },
            ],
            result: { say: "Su coeficiente es 0: conviene dejar su hueco." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "pol4-div-primer-termino",
            question: "¿Por qué dividimos 2x³ entre x²?",
            steps: [
              { say: "Nos fijamos solo en los términos de mayor grado: el del dividendo y el del divisor." },
              { say: "Buscamos por qué hay que multiplicar x² para obtener 2x³.", tex: String.raw`2x^3 : x^2 = 2x` },
            ],
            result: { say: "Cada término del cociente sale de dividir los primeros términos." },
          },
          {
            id: "pol4-div-por-que-restar",
            question: "¿Por qué después se multiplica y se resta?",
            steps: [
              { say: "Multiplicamos 2x por el divisor para ver cuánto «hemos repartido».", tex: String.raw`2x\,(x^2 + 1) = 2x^3 + 2x` },
              { say: "Restamos al dividendo para saber cuánto queda por repartir, como en una división de números." },
            ],
            result: { say: "Es el mismo proceso que la división larga: dividir, multiplicar y restar." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pol4-div-resta",
            question: "¿Cómo sale 3x² − 2x − 5?",
            steps: [
              { say: "Restamos término a término, con el 0x de hueco.", tex: String.raw`(2x^3 + 3x^2 + 0x - 5) - (2x^3 + 2x)` },
              { say: "Cambiamos el signo de lo que restamos.", tex: String.raw`2x^3 - 2x^3 + 3x^2 + 0x - 2x - 5` },
              { say: "Reducimos.", tex: String.raw`3x^2 - 2x - 5` },
            ],
            result: { say: "El 2x³ se va y el −2x aparece porque restamos 2x a 0x." },
          },
          {
            id: "pol4-div-seguir",
            question: "¿Cómo sé si tengo que seguir dividiendo?",
            steps: [
              { say: "Comparamos grados: lo que queda tiene grado 2, igual que el divisor." },
              { say: "Seguimos mientras el grado de lo que queda no sea menor que el del divisor." },
            ],
            result: { say: "Paramos cuando el resto tiene menos grado que el divisor." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pol4-div-menos-8",
            question: "¿De dónde sale −8?",
            steps: [
              { say: "Multiplicamos 3 por el divisor.", tex: String.raw`3\,(x^2 + 1) = 3x^2 + 3` },
              { say: "Restamos y juntamos los números.", tex: String.raw`-5 - 3 = -8` },
            ],
            result: { say: "Sale de −5 − 3.", tex: String.raw`R(x) = -2x - 8` },
          },
          {
            id: "pol4-div-resto-grado",
            question: "¿Por qué el resto tiene x? ¿No debería ser un número?",
            steps: [
              { say: "Comparamos: el divisor es de grado 2, así que el resto puede tener grado 0 o 1." },
              { say: "Solo cuando dividimos entre algo de grado 1, como x − 2, el resto es un número." },
            ],
            result: { say: "El resto solo tiene que tener grado menor que el divisor: −2x − 8 vale." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "pol4-div-comprobar",
            question: "¿Cómo compruebo la división?",
            steps: [
              { say: "Multiplicamos divisor por cociente.", tex: String.raw`(x^2 + 1)(2x + 3) = 2x^3 + 3x^2 + 2x + 3` },
              { say: "Sumamos el resto.", tex: String.raw`2x^3 + 3x^2 + 2x + 3 - 2x - 8 = 2x^3 + 3x^2 - 5` },
            ],
            result: { say: "Divisor por cociente más resto da el dividendo: la división está bien." },
          },
        ],
      },
    ],
  },

  /* 1 · Ruffini: (x³ − 4x² + x + 6) : (x − 2) → x² − 2x − 3, resto 0. */
  {
    id: "e4b-polinomios-ruffini",
    setId: "e4b-polinomios",
    index: 1,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "pol4-ruf-cuando",
            question: "¿Cuándo se puede usar Ruffini?",
            steps: [
              { say: "Comprobamos que el divisor es de la forma x − a: x más o menos un número." },
              { say: "Si dividiéramos entre x² + 1, por ejemplo, usaríamos la división larga." },
            ],
            result: { say: "Ruffini sirve solo para dividir entre x − a." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "pol4-ruf-por-que-2",
            question: "¿Por qué ponemos 2 y no −2?",
            steps: [
              { say: "Escribimos el divisor como x − a.", tex: String.raw`x - 2 = x - a \to a = 2` },
              { say: "Si fuera x + 2, ponemos −2, porque x + 2 = x − (−2)." },
            ],
            result: { say: "Va el número que anula el divisor: x − 2 se anula en x = 2." },
          },
          {
            id: "pol4-ruf-coeficientes",
            question: "¿Hay que poner los coeficientes en orden?",
            steps: [
              { say: "Los escribimos de mayor a menor grado, con su signo.", tex: String.raw`1 \quad -4 \quad 1 \quad 6` },
              { say: "Si faltara algún grado, ponemos un 0 en su lugar." },
            ],
            result: { say: "Sí: ordenados y sin saltarnos ningún grado." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pol4-ruf-cuentas",
            question: "¿Cómo salen −2, −3 y 0?",
            steps: [
              { say: "Bajamos el 1. Lo multiplicamos por 2 y lo sumamos al −4.", tex: String.raw`1 \cdot 2 = 2 \qquad -4 + 2 = -2` },
              { say: "Multiplicamos −2 por 2 y sumamos al 1.", tex: String.raw`-2 \cdot 2 = -4 \qquad 1 - 4 = -3` },
              { say: "Multiplicamos −3 por 2 y sumamos al 6.", tex: String.raw`-3 \cdot 2 = -6 \qquad 6 - 6 = 0` },
            ],
            result: { say: "Siempre multiplicamos por 2 y sumamos a la columna siguiente." },
          },
          {
            id: "pol4-ruf-sumar-no-restar",
            question: "¿Por qué se suma y no se resta como en la división?",
            steps: [
              { say: "Usamos el 2, que ya es el opuesto del −2 del divisor." },
              { say: "Como cambiamos el signo al escribirlo, en lugar de restar sumamos." },
            ],
            result: { say: "El cambio de signo está ya en el número de la izquierda: por eso sumamos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pol4-ruf-grado-menos",
            question: "¿Por qué el cociente empieza en x²?",
            steps: [
              { say: "Dividimos un polinomio de grado 3 entre uno de grado 1.", tex: String.raw`3 - 1 = 2` },
              { say: "Leemos 1, −2, −3 como coeficientes de x², x y el número.", tex: String.raw`x^2 - 2x - 3` },
            ],
            result: { say: "El cociente tiene un grado menos que el dividendo." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "pol4-ruf-resto-0",
            question: "¿Qué significa que el resto sea 0?",
            steps: [
              { say: "Vemos que la división es exacta: x − 2 cabe justo en el polinomio." },
              { say: "Lo escribimos como producto.", tex: String.raw`x^3 - 4x^2 + x + 6 = (x - 2)(x^2 - 2x - 3)` },
            ],
            result: { say: "Resto 0 quiere decir que x − 2 es un factor y que 2 es una raíz." },
          },
        ],
      },
    ],
  },

  /* 2 · Teorema del resto: x³ + kx − 4 divisible entre x − 2 → k = −2. */
  {
    id: "e4b-polinomios-resto",
    setId: "e4b-polinomios",
    index: 3,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pol4-res-teorema",
            question: "¿Qué dice el teorema del resto?",
            steps: [
              { say: "Dividimos P(x) entre x − a: el resto es un número." },
              { say: "Comprobamos que ese resto coincide con lo que vale P en x = a.", tex: String.raw`R = P(a)` },
            ],
            result: { say: "El resto de dividir entre x − a es P(a)." },
          },
          {
            id: "pol4-res-por-que-funciona",
            question: "¿Por qué el resto es P(2)?",
            steps: [
              { say: "Escribimos la división: dividendo igual a divisor por cociente más resto.", tex: String.raw`P(x) = (x - 2)\,C(x) + R` },
              { say: "Sustituimos x = 2: el paréntesis se anula.", tex: String.raw`P(2) = 0 \cdot C(2) + R = R` },
            ],
            result: { say: "Al poner x = 2 se va todo menos el resto." },
          },
          {
            id: "pol4-res-divisible",
            question: "¿Qué significa «divisible»?",
            steps: [{ say: "Decimos que es divisible cuando la división es exacta: el resto da 0." }],
            result: { say: "Divisible = resto 0, así que buscamos P(2) = 0." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pol4-res-sustituir",
            question: "¿De dónde salen el 8 y el 2k?",
            steps: [
              { say: "Cambiamos cada x por 2.", tex: String.raw`P(2) = 2^3 + k \cdot 2 - 4` },
              { say: "Calculamos.", tex: String.raw`8 + 2k - 4 = 4 + 2k` },
            ],
            result: { say: "2³ = 8 y k · 2 = 2k." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pol4-res-despejar",
            question: "¿Cómo sale k = −2?",
            steps: [
              { say: "Restamos 4 a los dos lados.", tex: String.raw`2k = -4` },
              { say: "Dividimos entre 2.", tex: String.raw`k = -2` },
            ],
            result: { say: "Despejamos k como una incógnita normal." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "pol4-res-comprobar",
            question: "¿Cómo compruebo que k = −2 está bien?",
            steps: [
              { say: "Escribimos el polinomio con k = −2.", tex: String.raw`P(x) = x^3 - 2x - 4` },
              { say: "Calculamos P(2).", tex: String.raw`8 - 4 - 4 = 0` },
            ],
            result: { say: "P(2) = 0: con k = −2 es divisible entre x − 2." },
          },
        ],
      },
    ],
  },

  /* 3 · Factorizar x³ − 4x² + x + 6 = (x − 2)(x − 3)(x + 1). */
  {
    id: "e4b-polinomios-factorizar",
    setId: "e4b-polinomios",
    index: 4,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pol4-fac-divisores-6",
            question: "¿Por qué probamos con los divisores de 6?",
            steps: [
              { say: "Sabemos que si una raíz entera existe, divide al término independiente." },
              { say: "Lo vemos con la factorización final: 6 sale de multiplicar −2, −3 y 1.", tex: String.raw`(-2) \cdot (-3) \cdot 1 = 6` },
              { say: "Así que probamos ±1, ±2, ±3 y ±6." },
            ],
            result: { say: "Las raíces enteras están entre los divisores del término independiente." },
          },
          {
            id: "pol4-fac-p2",
            question: "¿Cómo sale P(2) = 0?",
            steps: [
              { say: "Sustituimos x = 2.", tex: String.raw`2^3 - 4 \cdot 2^2 + 2 + 6 = 8 - 16 + 2 + 6` },
              { say: "Sumamos.", tex: String.raw`= 0` },
            ],
            result: { say: "Da 0, así que 2 es raíz." },
          },
          {
            id: "pol4-fac-p1",
            question: "¿Y por qué no empezamos por el 1?",
            steps: [
              { say: "Probamos con 1.", tex: String.raw`1 - 4 + 1 + 6 = 4` },
              { say: "No da 0: 1 no es raíz, y seguimos probando." },
            ],
            result: { say: "Se puede empezar por el 1; simplemente no es raíz." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pol4-fac-de-donde",
            question: "¿Por qué podemos escribir (x − 2) por el cociente?",
            steps: [
              { say: "Recordamos la división del ejercicio de Ruffini: resto 0." },
              { say: "Escribimos el dividendo como divisor por cociente.", tex: String.raw`P(x) = (x - 2)(x^2 - 2x - 3)` },
            ],
            result: { say: "Como la división es exacta, P es el divisor por el cociente." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pol4-fac-raices-2-grado",
            question: "¿Cómo salen 3 y −1?",
            steps: [
              { say: "Resolvemos x² − 2x − 3 = 0 con la fórmula.", tex: String.raw`x = \frac{2 \pm \sqrt{4 + 12}}{2} = \frac{2 \pm 4}{2}` },
              { say: "Separamos.", tex: String.raw`x = 3 \qquad x = -1` },
            ],
            result: { say: "Son las raíces del cociente." },
          },
          {
            id: "pol4-fac-signos",
            question: "¿Por qué la raíz −1 da (x + 1)?",
            steps: [
              { say: "Escribimos cada raíz r como el factor (x − r).", tex: String.raw`x - (-1) = x + 1` },
            ],
            result: { say: "El factor lleva el signo contrario a la raíz." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "pol4-fac-comprobar",
            question: "¿Cómo compruebo la factorización?",
            steps: [
              { say: "Multiplicamos los dos últimos factores.", tex: String.raw`(x - 3)(x + 1) = x^2 - 2x - 3` },
              { say: "Multiplicamos por (x − 2).", tex: String.raw`(x - 2)(x^2 - 2x - 3) = x^3 - 4x^2 + x + 6` },
            ],
            result: { say: "Vuelve el polinomio original: la factorización es correcta." },
          },
        ],
      },
    ],
  },

  /* 4 · Simplificar (x² − 9)/(x² + 3x) = (x − 3)/x. */
  {
    id: "e4b-polinomios-simplificar",
    setId: "e4b-polinomios",
    index: 8,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pol4-sim-diferencia-cuadrados",
            question: "¿Cómo sé que x² − 9 es (x + 3)(x − 3)?",
            steps: [
              { say: "Reconocemos una resta de dos cuadrados: x² y 9 = 3².", tex: String.raw`a^2 - b^2 = (a + b)(a - b)` },
              { say: "Lo comprobamos multiplicando.", tex: String.raw`(x + 3)(x - 3) = x^2 - 3x + 3x - 9 = x^2 - 9` },
            ],
            result: { say: "Diferencia de cuadrados es suma por diferencia." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pol4-sim-factor-comun",
            question: "¿Cómo sale x(x + 3)?",
            steps: [
              { say: "Vemos una x en los dos términos y la sacamos fuera.", tex: String.raw`x^2 + 3x = x \cdot x + x \cdot 3 = x\,(x + 3)` },
            ],
            result: { say: "Sacamos la x como factor común." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pol4-sim-por-que-factores",
            question: "¿Por qué no puedo tachar los x²?",
            steps: [
              { say: "Probamos con x = 1: la fracción original vale −8/4 = −2.", tex: String.raw`\frac{1 - 9}{1 + 3} = -2` },
              { say: "Si tacháramos los x², nos quedaría −9/(3x), que con x = 1 da −3: no es lo mismo." },
              { say: "Solo podemos tachar lo que multiplica a todo el numerador y a todo el denominador." },
            ],
            result: { say: "Los x² son sumandos, no factores: tacharlos cambia la fracción." },
          },
          {
            id: "pol4-sim-comprobar",
            question: "¿Cómo compruebo la simplificación?",
            steps: [
              { say: "Damos un valor, x = 1, a la simplificada.", tex: String.raw`\frac{1 - 3}{1} = -2` },
              { say: "Vemos que coincide con la original, que también daba −2." },
            ],
            result: { say: "Dan lo mismo: la simplificación está bien." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "pol4-sim-x-menos-3",
            question: "¿Se puede valer x = −3?",
            steps: [
              { say: "Sustituimos x = −3 en la fracción original: el denominador da 0.", tex: String.raw`9 - 9 = 0` },
              { say: "Aunque en la simplificada no lo veamos, x = −3 sigue sin estar permitido, igual que x = 0." },
            ],
            result: { say: "No: x no puede ser 0 ni −3." },
          },
        ],
      },
    ],
  },

  /* 5 · 2/(x − 1) + 3/(x + 1) = (5x − 1)/(x² − 1). */
  {
    id: "e4b-polinomios-sumar",
    setId: "e4b-polinomios",
    index: 9,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pol4-sum-mcm",
            question: "¿Por qué el denominador común es el producto?",
            steps: [
              { say: "Comparamos los denominadores: x − 1 y x + 1 no tienen ningún factor en común." },
              { say: "Igual que con 3 y 5, cuyo m.c.m. es 15, multiplicamos los dos.", tex: String.raw`(x - 1)(x + 1)` },
            ],
            result: { say: "Sin factores comunes, el m.c.m. es el producto." },
          },
          {
            id: "pol4-sum-x2-menos-1",
            question: "¿Por qué (x − 1)(x + 1) = x² − 1?",
            steps: [
              { say: "Multiplicamos: los términos del medio se anulan.", tex: String.raw`x^2 + x - x - 1 = x^2 - 1` },
            ],
            result: { say: "Es suma por diferencia: x² − 1²." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pol4-sum-lo-que-falta",
            question: "¿Por qué el 2 se multiplica por (x + 1)?",
            steps: [
              { say: "Vemos que al primer denominador, x − 1, le falta x + 1 para llegar al común." },
              { say: "Multiplicamos arriba y abajo por lo mismo, así la fracción no cambia.", tex: String.raw`\frac{2}{x - 1} = \frac{2\,(x + 1)}{(x - 1)(x + 1)}` },
            ],
            result: { say: "Cada numerador se multiplica por lo que le falta a su denominador." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pol4-sum-numerador",
            question: "¿Cómo sale 5x − 1?",
            steps: [
              { say: "Quitamos los paréntesis.", tex: String.raw`2x + 2 + 3x - 3` },
              { say: "Juntamos las x y los números.", tex: String.raw`5x - 1` },
            ],
            result: { say: "Es 2(x + 1) + 3(x − 1) reducido." },
          },
          {
            id: "pol4-sum-simplificar",
            question: "¿Se puede simplificar más?",
            steps: [
              { say: "Buscamos si 5x − 1 tiene algún factor (x − 1) o (x + 1)." },
              { say: "Probamos x = 1 y x = −1 en el numerador: dan 4 y −6, ninguno es 0." },
            ],
            result: { say: "No: el numerador no comparte factores con el denominador." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "pol4-sum-comprobar",
            question: "¿Cómo compruebo la suma?",
            steps: [
              { say: "Damos un valor, x = 2, a la suma original.", tex: String.raw`\frac{2}{1} + \frac{3}{3} = 3` },
              { say: "Lo damos también al resultado.", tex: String.raw`\frac{10 - 1}{4 - 1} = \frac{9}{3} = 3` },
            ],
            result: { say: "Coinciden: la suma está bien." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-polinomios-identidades",
    setId: "e4b-polinomios",
    index: 2,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pob4-identidades-1a",
            question: "¿De dónde sale −12x?",
            steps: [
              { say: "Calculamos el doble producto: 2 · 2x · 3 = 12x, con signo menos." },
            ],
            result: { say: "4x² − 12x + 9." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pob4-identidades-2a",
            question: "¿Por qué no hay término con x?",
            steps: [
              { say: "Multiplicamos todo con todo: +6x y −6x se anulan." },
            ],
            result: { say: "4x² − 9." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pob4-identidades-3a",
            question: "¿Por qué +9 al final?",
            steps: [
              { say: "Restamos −9, que es sumar 9." },
            ],
            result: { say: "−12x + 18." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-polinomios-valor-k",
    setId: "e4b-polinomios",
    index: 5,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pob4-valor-k-1a",
            question: "¿Por qué P(3)?",
            steps: [
              { say: "Recordamos que el resto de dividir entre x − a es P(a): queremos resto cero." },
            ],
            result: { say: "P(3) = 0." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pob4-valor-k-2a",
            question: "¿Cómo salen 27 y 18?",
            steps: [
              { say: "Calculamos 3³ = 27 y 2 · 3² = 18." },
            ],
            result: { say: "27 − 18 + 3k + 6." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pob4-valor-k-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Dividimos por Ruffini x³ − 2x² − 5x + 6 entre x − 3 y nos da resto 0." },
            ],
            result: { say: "Es divisible." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-polinomios-bicuadrado",
    setId: "e4b-polinomios",
    index: 6,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pob4-bicuadrado-1a",
            question: "¿Para qué el cambio?",
            steps: [
              { say: "Vemos que solo hay potencias pares: con z = x² nos queda de segundo grado." },
            ],
            result: { say: "Raíces z = 1 y z = 4." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pob4-bicuadrado-2a",
            question: "¿Por qué volvemos a x?",
            steps: [
              { say: "Deshacemos el cambio porque nos piden el polinomio en x." },
            ],
            result: { say: "(x² − 1)(x² − 4)." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pob4-bicuadrado-3a",
            question: "¿Cómo compruebo las raíces?",
            steps: [
              { say: "Sustituimos x = 2: 16 − 20 + 4 = 0." },
            ],
            result: { say: "Raíces 1, −1, 2 y −2." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-polinomios-producto-fracciones",
    setId: "e4b-polinomios",
    index: 7,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pob4-producto-fracciones-1a",
            question: "¿Por qué factorizar antes?",
            steps: [
              { say: "Buscamos factores comunes para tachar: sin factorizar no los vemos." },
            ],
            result: { say: "Suma por diferencia y factor común." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pob4-producto-fracciones-2a",
            question: "¿Por qué no multiplicamos ya?",
            steps: [
              { say: "Dejamos los productos indicados para poder simplificar." },
            ],
            result: { say: "Así se ve qué se repite." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pob4-producto-fracciones-3a",
            question: "¿Qué se tacha?",
            steps: [
              { say: "Tachamos x + 1 y x − 3, que están arriba y abajo." },
            ],
            result: { say: "Queda x(x + 3)." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-polinomios-caja",
    setId: "e4b-polinomios",
    index: 10,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pob4-caja-1a",
            question: "¿Por qué 20 − 2x?",
            steps: [
              { say: "Quitamos un cuadrado en cada extremo del lado: x por la izquierda y x por la derecha." },
            ],
            result: { say: "Base de lado 20 − 2x." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pob4-caja-2a",
            question: "¿Por qué la altura es x?",
            steps: [
              { say: "Doblamos hacia arriba las pestañas, que miden x." },
            ],
            result: { say: "V = x(20 − 2x)²." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pob4-caja-3a",
            question: "¿Qué valores puede tomar x?",
            steps: [
              { say: "Pensamos que la base tiene que existir: 20 − 2x > 0." },
            ],
            result: { say: "x entre 0 y 10." },
          },
        ],
      },
    ],
  },
];
