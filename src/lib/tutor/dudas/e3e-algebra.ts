import type { ExerciseDoubts } from "../doubts";

/**
 * 3.º ESO: dudas de alumno de cada ejercicio del cuaderno `e3e-algebra`
 * (`src/components/lesson/notebook/ejercicios/eso3/AlgebraEjercicios.tsx`). Una entrada por ejercicio, con `index`
 * desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E3E_ALGEBRA: ExerciseDoubts[] = [
  /* 0 · Tres consecutivos: x + (x + 1) + (x + 2) = 3x + 3 = 3(x + 1). */
  {
    id: "e3e-algebra-consecutivos",
    setId: "e3e-algebra",
    index: 0,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "alg3-cons-por-que-letra",
            question: "¿Por qué hay que usar una letra si no me dan ningún número?",
            steps: [
              { say: "Queremos decir algo que valga para cualquier trío de consecutivos, no solo para uno." },
              { say: "Usamos x como «un número cualquiera»: así lo que obtengamos sirve para todos." },
            ],
            result: { say: "La letra representa cualquier número: el resultado vale siempre." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "alg3-cons-mas-1",
            question: "¿Por qué el siguiente es x + 1 y el otro x + 2?",
            steps: [
              { say: "Pensamos en un ejemplo: 7, 8 y 9. Cada uno es el anterior más 1." },
              { say: "Al segundo le sumamos 1 a x; al tercero, 1 más, es decir, 2.", tex: String.raw`7 \quad 7 + 1 \quad 7 + 2` },
            ],
            result: { say: "Consecutivos van de uno en uno: x, x + 1 y x + 2." },
          },
          {
            id: "alg3-cons-x-mas-x",
            question: "¿Por qué no pongo x, x + 1 y x + 1 + 1 + …?",
            steps: [
              { say: "Escribimos x + 1 + 1 de forma más corta: sumamos los unos.", tex: String.raw`x + 1 + 1 = x + 2` },
            ],
            result: { say: "Es lo mismo, solo que simplificado." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg3-cons-parentesis",
            question: "¿Para qué sirven los paréntesis si estamos sumando?",
            steps: [
              { say: "Los usamos para ver claro dónde empieza y acaba cada número." },
              { say: "Delante hay un más, así que podemos quitarlos sin cambiar nada.", tex: String.raw`x + x + 1 + x + 2` },
            ],
            result: { say: "Solo ordenan: con un más delante, los paréntesis no cambian nada." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg3-cons-3x-3",
            question: "¿De dónde sale 3x + 3?",
            steps: [
              { say: "Juntamos las x: hay tres.", tex: String.raw`x + x + x = 3x` },
              { say: "Juntamos los números.", tex: String.raw`1 + 2 = 3` },
            ],
            result: { say: "Sumamos las x por un lado y los números por otro.", tex: String.raw`3x + 3` },
          },
          {
            id: "alg3-cons-factor-comun",
            question: "¿Cómo se saca el 3 fuera?",
            steps: [
              { say: "Vemos que los dos términos son múltiplos de 3.", tex: String.raw`3x = 3 \cdot x \qquad 3 = 3 \cdot 1` },
              { say: "Sacamos el 3 y dentro dejamos lo que queda de cada uno.", tex: String.raw`3x + 3 = 3\,(x + 1)` },
            ],
            result: { say: "Es el factor común: 3 por (x + 1)." },
          },
          {
            id: "alg3-cons-del-medio",
            question: "¿Por qué dice que es el triple del número del medio?",
            steps: [
              { say: "Miramos los tres números: el del medio es x + 1." },
              { say: "Comprobamos con 7, 8 y 9.", tex: String.raw`7 + 8 + 9 = 24 = 3 \cdot 8` },
            ],
            result: { say: "3(x + 1) es tres veces el número central." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "alg3-cons-multiplo-3",
            question: "¿Entonces la suma de tres consecutivos es siempre múltiplo de 3?",
            steps: [
              { say: "Miramos la expresión: es 3 por un número entero.", tex: String.raw`3\,(x + 1)` },
              { say: "Lo probamos con otros: 20 + 21 + 22 = 63, que es 3 · 21." },
            ],
            result: { say: "Sí: siempre sale múltiplo de 3." },
          },
        ],
      },
    ],
  },

  /* 1 · (x + 3)² = x² + 6x + 9. */
  {
    id: "e3e-algebra-cuadrado-suma",
    setId: "e3e-algebra",
    index: 1,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg3-cs-no-x2-9",
            question: "¿Por qué (x + 3)² no es x² + 9?",
            steps: [
              { say: "Escribimos el cuadrado como un producto.", tex: String.raw`(x + 3)^2 = (x + 3)(x + 3)` },
              { say: "Multiplicamos todo por todo: salen cuatro productos.", tex: String.raw`x^2 + 3x + 3x + 9` },
              { say: "Lo probamos con x = 1: (1 + 3)² = 16, pero 1 + 9 = 10." },
            ],
            result: { say: "Faltan los productos cruzados: el cuadrado no se reparte en una suma." },
          },
          {
            id: "alg3-cs-de-donde-identidad",
            question: "¿De dónde sale la fórmula?",
            steps: [
              { say: "Multiplicamos (a + b) por (a + b).", tex: String.raw`a \cdot a + a \cdot b + b \cdot a + b \cdot b` },
              { say: "Juntamos ab y ba, que son lo mismo.", tex: String.raw`a^2 + 2ab + b^2` },
            ],
            result: { say: "Es el producto de (a + b) por sí mismo, ya simplificado." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg3-cs-quien-es-a",
            question: "¿Cómo sé quién es a y quién es b?",
            steps: [
              { say: "Comparamos (x + 3) con (a + b): el primero es x y el segundo es 3." },
            ],
            result: { say: "a es lo primero del paréntesis y b, lo segundo: a = x, b = 3." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg3-cs-6x",
            question: "¿De dónde sale el 6x?",
            steps: [{ say: "Calculamos el doble del primero por el segundo.", tex: String.raw`2 \cdot x \cdot 3 = 6x` }],
            result: { say: "Es el doble producto: 2 · x · 3." },
          },
          {
            id: "alg3-cs-dibujo",
            question: "¿Cómo se ve en el dibujo?",
            steps: [
              { say: "Dibujamos un cuadrado de lado x + 3 y lo partimos en cuatro trozos." },
              { say: "Vemos un cuadrado de x por x, dos rectángulos de x por 3 y un cuadradito de 3 por 3.", tex: String.raw`x^2 + 3x + 3x + 9` },
            ],
            result: { say: "Los dos rectángulos iguales son el 6x." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "alg3-cs-comprobar",
            question: "¿Cómo compruebo el resultado?",
            steps: [
              { say: "Damos un valor, x = 2.", tex: String.raw`(2 + 3)^2 = 25` },
              { say: "Lo sustituimos en el resultado.", tex: String.raw`4 + 12 + 9 = 25` },
            ],
            result: { say: "Coinciden: el desarrollo está bien." },
          },
        ],
      },
    ],
  },

  /* 2 · (2x − 5)² = 4x² − 20x + 25. */
  {
    id: "e3e-algebra-cuadrado-diferencia",
    setId: "e3e-algebra",
    index: 5,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg3-cd-signo-b2",
            question: "¿Por qué el último término es +25 y no −25?",
            steps: [
              { say: "Calculamos el cuadrado de −5: menos por menos da más.", tex: String.raw`(-5)^2 = 25` },
              { say: "Vemos que solo el doble producto lleva el menos, porque mezcla un término positivo con uno negativo." },
            ],
            result: { say: "Los cuadrados siempre son positivos; solo resta el término del medio." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg3-cd-a-entero",
            question: "¿Por qué a es 2x y no solo x?",
            steps: [
              { say: "Miramos el primer término del paréntesis completo: es 2x." },
              { say: "Lo sustituimos entero, entre paréntesis.", tex: String.raw`a = 2x \to a^2 = (2x)^2` },
            ],
            result: { say: "a es todo el primer término, con su número." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg3-cd-4x2",
            question: "¿Por qué (2x)² da 4x²?",
            steps: [
              { say: "Multiplicamos 2x por 2x.", tex: String.raw`2x \cdot 2x = 2 \cdot 2 \cdot x \cdot x = 4x^2` },
              { say: "Elevamos al cuadrado el 2 y también la x." },
            ],
            result: { say: "Se elevan los dos: 2² = 4 y x · x = x²." },
          },
          {
            id: "alg3-cd-20x",
            question: "¿De dónde sale el 20x?",
            steps: [{ say: "Multiplicamos 2 por 2x por 5.", tex: String.raw`2 \cdot 2x \cdot 5 = 20x` }],
            result: { say: "Es el doble producto, y va restando.", tex: String.raw`-20x` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "alg3-cd-comprobar",
            question: "¿Cómo compruebo el resultado?",
            steps: [
              { say: "Damos el valor x = 1.", tex: String.raw`(2 - 5)^2 = (-3)^2 = 9` },
              { say: "Lo sustituimos en el resultado.", tex: String.raw`4 - 20 + 25 = 9` },
            ],
            result: { say: "Coinciden: el desarrollo es correcto." },
          },
        ],
      },
    ],
  },

  /* 3 · (3x + 2)(3x − 2) = 9x² − 4. */
  {
    id: "e3e-algebra-suma-diferencia",
    setId: "e3e-algebra",
    index: 6,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg3-sd-reconocer",
            question: "¿Cómo sé que es suma por diferencia?",
            steps: [
              { say: "Miramos los dos paréntesis: tienen los mismos términos, 3x y 2." },
              { say: "Vemos que solo cambia el signo del medio: uno suma y el otro resta." },
            ],
            result: { say: "Mismos términos y signos distintos: suma por diferencia." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg3-sd-cruzados",
            question: "¿Por qué se anulan los productos cruzados?",
            steps: [
              { say: "Multiplicamos todo por todo.", tex: String.raw`9x^2 - 6x + 6x - 4` },
              { say: "Vemos que −6x y +6x se cancelan.", tex: String.raw`-6x + 6x = 0` },
            ],
            result: { say: "Un producto cruzado es positivo y el otro negativo: suman 0." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg3-sd-9x2-4",
            question: "¿De dónde salen el 9x² y el 4?",
            steps: [
              { say: "Elevamos 3x al cuadrado.", tex: String.raw`(3x)^2 = 9x^2` },
              { say: "Elevamos 2 al cuadrado.", tex: String.raw`2^2 = 4` },
            ],
            result: { say: "Son los cuadrados de los dos términos, restados.", tex: String.raw`9x^2 - 4` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "alg3-sd-numeros",
            question: "¿Sirve para hacer cuentas de cabeza?",
            steps: [
              { say: "Escribimos 21 · 19 como suma por diferencia.", tex: String.raw`(20 + 1)(20 - 1) = 400 - 1 = 399` },
            ],
            result: { say: "Sí: convierte algunos productos en una resta fácil." },
          },
        ],
      },
    ],
  },

  /* 4 · Factorizar: x² − 10x + 25 = (x − 5)² y 4x² − 9 = (2x + 3)(2x − 3). */
  {
    id: "e3e-algebra-factorizar",
    setId: "e3e-algebra",
    index: 9,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "alg3-fac-que-es",
            question: "¿Qué significa factorizar?",
            steps: [
              { say: "Escribimos la expresión como una multiplicación, en lugar de como una suma." },
              { say: "Usamos las identidades al revés: partimos del resultado y volvemos al producto." },
            ],
            result: { say: "Factorizar es convertir una suma en un producto." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "alg3-fac-como-veo",
            question: "¿Cómo veo que es un cuadrado perfecto?",
            steps: [
              { say: "Buscamos dos términos que sean cuadrados: x² y 25 = 5²." },
              { say: "Comprobamos que el del medio es el doble de x por 5.", tex: String.raw`2 \cdot x \cdot 5 = 10x` },
            ],
            result: { say: "Si los extremos son cuadrados y el del medio es su doble producto, es un cuadrado." },
          },
          {
            id: "alg3-fac-si-no-cuadra",
            question: "¿Y si el término del medio no fuera 10x?",
            steps: [
              { say: "Probamos con x² − 8x + 25: el doble producto tendría que ser 10x." },
              { say: "Vemos que no coincide: no es un cuadrado perfecto y esta identidad no sirve." },
            ],
            result: { say: "Si no cuadra el doble producto, no es un cuadrado." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg3-fac-menos",
            question: "¿Por qué (x − 5) y no (x + 5)?",
            steps: [
              { say: "Miramos el signo del término del medio: es −10x." },
              { say: "Usamos la identidad que resta: el cuadrado de una diferencia.", tex: String.raw`(x - 5)^2 = x^2 - 10x + 25` },
            ],
            result: { say: "El doble producto resta, así que es (x − 5)²." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg3-fac-diferencia",
            question: "¿Cómo sé que 4x² − 9 es diferencia de cuadrados?",
            steps: [
              { say: "Vemos dos términos que restan, y los dos son cuadrados.", tex: String.raw`4x^2 = (2x)^2 \qquad 9 = 3^2` },
              { say: "Aplicamos la identidad al revés.", tex: String.raw`a^2 - b^2 = (a + b)(a - b)` },
            ],
            result: { say: "Dos cuadrados restando se factorizan como suma por diferencia." },
          },
          {
            id: "alg3-fac-suma",
            question: "¿Y 4x² + 9 se puede factorizar igual?",
            steps: [
              { say: "Comprobamos con suma por diferencia: siempre da una resta, nunca una suma." },
              { say: "Concluimos que una suma de cuadrados no sale de ninguna de estas identidades." },
            ],
            result: { say: "No: solo la diferencia de cuadrados se factoriza así." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "alg3-fac-comprobar",
            question: "¿Cómo compruebo la factorización?",
            steps: [
              { say: "Multiplicamos los factores y vemos si vuelve la expresión.", tex: String.raw`(2x + 3)(2x - 3) = 4x^2 - 9` },
            ],
            result: { say: "Si al multiplicar sale lo de partida, está bien factorizado." },
          },
        ],
      },
    ],
  },

  /* 5 · (x + 2)(x² − 3x + 1) = x³ − x² − 5x + 2. */
  {
    id: "e3e-algebra-producto",
    setId: "e3e-algebra",
    index: 10,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg3-prod-tabla",
            question: "¿Para qué sirve la tabla?",
            steps: [
              { say: "Ponemos x y 2 en un lado y x², −3x y 1 en el otro." },
              { say: "Rellenamos las 2 · 3 = 6 casillas: así no se nos olvida ningún producto." },
            ],
            result: { say: "La tabla ordena todos los productos de todo por todo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg3-prod-fila-x",
            question: "¿Cómo sale la fila de la x?",
            steps: [
              { say: "Multiplicamos x por cada término, sumando exponentes.", tex: String.raw`x \cdot x^2 = x^3 \qquad x \cdot (-3x) = -3x^2 \qquad x \cdot 1 = x` },
            ],
            result: { say: "Es x por cada término del segundo polinomio." },
          },
          {
            id: "alg3-prod-fila-2",
            question: "¿Y la fila del 2?",
            steps: [
              { say: "Multiplicamos 2 por cada término.", tex: String.raw`2 \cdot x^2 = 2x^2 \qquad 2 \cdot (-3x) = -6x \qquad 2 \cdot 1 = 2` },
            ],
            result: { say: "Es 2 por cada término." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg3-prod-semejantes",
            question: "¿Qué términos se pueden juntar?",
            steps: [
              { say: "Juntamos solo los que tienen la misma letra con el mismo exponente." },
              { say: "Agrupamos los x² entre sí y las x entre sí.", tex: String.raw`-3x^2 + 2x^2 \qquad x - 6x` },
            ],
            result: { say: "Solo se suman términos semejantes: x² con x², x con x." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "alg3-prod-reducir",
            question: "¿Cómo salen −x² y −5x?",
            steps: [
              { say: "Sumamos los coeficientes de x².", tex: String.raw`-3 + 2 = -1 \to -x^2` },
              { say: "Sumamos los coeficientes de x.", tex: String.raw`1 - 6 = -5 \to -5x` },
            ],
            result: { say: "Sumamos los números que acompañan a cada letra." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "alg3-prod-comprobar",
            question: "¿Cómo compruebo el producto?",
            steps: [
              { say: "Damos el valor x = 1 a los factores.", tex: String.raw`(1 + 2)(1 - 3 + 1) = 3 \cdot (-1) = -3` },
              { say: "Lo damos al resultado.", tex: String.raw`1 - 1 - 5 + 2 = -3` },
            ],
            result: { say: "Coinciden: el producto está bien." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-algebra-deposito",
    setId: "e3e-algebra",
    index: 2,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg3-dep-de",
            question: "¿Por qué se multiplica?",
            steps: [
              { say: "Traducimos «dos quintos de x» por una multiplicación, como «la mitad de x» es x/2." },
            ],
            result: { say: "Dos quintos de x = 2/5 · x." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg3-dep-20",
            question: "¿Los 20 litros son de lo que queda?",
            steps: [
              { say: "Leemos: son 20 litros justos, no una fracción, así que los restamos tal cual." },
            ],
            result: { say: "Se restan 20 litros sin más." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg3-dep-juntar",
            question: "¿Cómo sale 3/5?",
            steps: [
              { say: "Escribimos x como 5/5 de x y restamos 2/5: nos quedan 3/5." },
            ],
            result: { say: "Los términos con x se juntan; el 20 se queda aparte." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-algebra-camisetas",
    setId: "e3e-algebra",
    index: 3,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg3-cam-085",
            question: "¿Por qué 0,85?",
            steps: [
              { say: "Restamos al 100 % del precio el 15 % de rebaja: queda el 85 %." },
              { say: "Lo escribimos como decimal: 0,85." },
            ],
            result: { say: "Rebajar un 15 % es multiplicar por 0,85." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg3-cam-misma",
            question: "¿Por qué la misma x?",
            steps: [
              { say: "Leemos que las dos tenían el mismo precio antes de la rebaja." },
            ],
            result: { say: "Una sola letra para el precio de las dos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg3-cam-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Probamos con x = 20 €: pagamos 17 € y 16 €, en total 33 €." },
              { say: "Calculamos 1,65 · 20 = 33." },
            ],
            result: { say: "Cuadra." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-algebra-factor",
    setId: "e3e-algebra",
    index: 4,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg3-fac-4",
            question: "¿Por qué 4 y no 2?",
            steps: [
              { say: "Comprobamos que 2 también divide a todos, pero queremos sacar lo máximo posible." },
            ],
            result: { say: "Sacamos el máximo común divisor." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg3-fac-x",
            question: "¿Por qué solo una x?",
            steps: [
              { say: "Miramos el último término, 4x: solo tiene una x." },
              { say: "No podemos sacar más x de las que tiene el término que menos tiene." },
            ],
            result: { say: "Se saca la menor potencia común." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg3-fac-menos1",
            question: "¿Por qué queda −1 al final?",
            steps: [
              { say: "Dividimos −4x entre 4x: nos da −1, no 0." },
            ],
            result: { say: "Si un término sale entero, queda un 1 en su lugar." },
          },
          {
            id: "alg3-fac-deshacer",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Multiplicamos 4x por cada término del paréntesis y nos vuelve a salir el polinomio." },
            ],
            result: { say: "Sacar factor común es deshacer la propiedad distributiva." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-algebra-reduce",
    setId: "e3e-algebra",
    index: 7,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg3-red-primero",
            question: "¿Por qué empiezo por los productos?",
            steps: [
              { say: "Respetamos la jerarquía: primero multiplicamos y después restamos." },
            ],
            result: { say: "Productos primero, sumas y restas al final." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg3-red-cuatro",
            question: "¿De dónde salen los cuatro términos?",
            steps: [
              { say: "Multiplicamos x por 2x y por −1, y después −3 por 2x y por −1." },
              { say: "Nos sale 2x² − x − 6x + 3." },
            ],
            result: { say: "Cada término del primero por cada término del segundo." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg3-red-parentesis",
            question: "¿Por qué pongo el producto entre paréntesis?",
            steps: [
              { say: "Restamos el producto entero, no solo su primer término." },
              { say: "Con el paréntesis nos acordamos de cambiar todos los signos." },
            ],
            result: { say: "Es el error más común: cambiar solo el primer signo." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "alg3-red-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Damos un valor, x = 1, al principio: 1 · 1 − (−2) · 1 = 3." },
              { say: "Lo damos en el resultado: 1 + 5 − 3 = 3." },
            ],
            result: { say: "Coinciden." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-algebra-rectangulo",
    setId: "e3e-algebra",
    index: 8,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg3-rec-mas5",
            question: "¿Por qué y = x + 5?",
            steps: [
              { say: "Leemos que el largo mide 5 más que el corto: sumamos 5 al corto." },
            ],
            result: { say: "El lado largo es x + 5." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg3-rec-sustituir",
            question: "¿Para qué sustituimos?",
            steps: [
              { say: "Reducimos dos incógnitas a una: así nos queda una sola ecuación." },
            ],
            result: { say: "Con una incógnita podemos resolverla." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg3-rec-resolver",
            question: "¿Cuánto miden los lados?",
            steps: [
              { say: "Probamos con x = 3: 9 + 15 = 24. Funciona." },
              { say: "Calculamos el otro lado: 3 + 5 = 8." },
            ],
            result: { say: "El rectángulo mide 3 m por 8 m." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-algebra-identidad-resta",
    setId: "e3e-algebra",
    index: 11,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg3-ide-no-x2-4",
            question: "¿Por qué no es x² − 4?",
            steps: [
              { say: "Multiplicamos (x − 2)(x − 2) término a término: x² − 2x − 2x + 4." },
              { say: "Vemos que aparecen los términos del medio, −4x." },
            ],
            result: { say: "El cuadrado de una resta no es la resta de los cuadrados." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg3-ide-otra",
            question: "¿x² − 4 es otra identidad?",
            steps: [
              { say: "Reconocemos una suma por diferencia: (x + 2)(x − 2)." },
              { say: "Aquí no hace falta factorizarlo: solo multiplicamos por 2." },
            ],
            result: { say: "Sí, pero en este ejercicio no la necesitamos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg3-ide-signo",
            question: "¿Por qué el −8 cambia a +8?",
            steps: [
              { say: "Restamos 2x² − 8: quitamos 2x² y quitamos −8, que es sumar 8." },
            ],
            result: { say: "El menos de delante cambia todos los signos." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "alg3-ide-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Damos x = 0 al principio: 4 − 2 · (−4) = 12." },
              { say: "Lo damos en el resultado: 12." },
            ],
            result: { say: "Coinciden." },
          },
        ],
      },
    ],
  },
];
