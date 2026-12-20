import type { ExerciseDoubts } from "../doubts";

/**
 * 4.º ESO: dudas de alumno de cada ejercicio del cuaderno `e4b-reales`
 * (`src/components/lesson/notebook/ejercicios/eso4b/RealesEjercicios.tsx`). Una entrada por ejercicio, con `index`
 * desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E4B_REALES: ExerciseDoubts[] = [
  // 1 · −2 ≤ x < 3 → [−2, 3).
  {
    id: "e4b-reales-intervalo",
    setId: "e4b-reales",
    index: 0,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "rea4b-int-leer",
            question: "¿Cómo se lee −2 ≤ x < 3?",
            steps: [
              { say: "Lo leemos como «x es mayor o igual que −2 y menor que 3»." },
              { say: "Buscamos todos los números entre −2 y 3, contando el −2 pero no el 3." },
            ],
            result: { say: "Son los números desde −2 (incluido) hasta 3 (sin incluir)." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "rea4b-int-corchete",
            question: "¿Cómo sé que el −2 está incluido?",
            steps: [
              { say: "Miramos el símbolo: lleva una rayita debajo, que significa «o igual»." },
              { say: "Lo marcamos con corchete en el intervalo y con punto lleno en la recta." },
            ],
            result: { say: "Con «o igual» el extremo entra: corchete." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rea4b-int-parentesis",
            question: "¿Por qué el 3 no está incluido?",
            steps: [
              { say: "Miramos el símbolo: es «menor que», sin rayita." },
              { say: "Comprobamos que 3 < 3 es falso, así que el 3 no cumple." },
            ],
            result: { say: "Sin «o igual» el extremo queda fuera: paréntesis." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rea4b-int-semiabierto",
            question: "¿Por qué se llama semiabierto?",
            steps: [
              { say: "Vemos que tiene un extremo cerrado y otro abierto: medio y medio." },
            ],
            result: { say: "Un corchete y un paréntesis: semiabierto." },
          },
        ],
      },
    ],
  },

  // 2 · x > 1 → (1, +∞); x ≤ 0 → (−∞, 0].
  {
    id: "e4b-reales-semirrectas",
    setId: "e4b-reales",
    index: 1,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rea4b-semi-infinito",
            question: "¿Qué significa +∞?",
            steps: [
              { say: "Lo usamos para decir que el intervalo no tiene final por la derecha." },
              { say: "Notamos que no es un número: no se puede «llegar» a él." },
            ],
            result: { say: "Más infinito indica que sigue sin fin hacia la derecha." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rea4b-semi-parentesis-inf",
            question: "¿Por qué el infinito siempre lleva paréntesis?",
            steps: [
              { say: "Ponemos corchete solo en los extremos que pertenecen al intervalo." },
              { say: "Como el infinito no es un número, no lo podemos incluir." },
            ],
            result: { say: "Junto al infinito siempre va paréntesis." },
          },
          {
            id: "rea4b-semi-orden",
            question: "¿Por qué se escribe −∞ primero?",
            steps: [
              { say: "Escribimos los intervalos de izquierda a derecha: primero el extremo menor." },
              { say: "Vemos que los números menores que 0 van hacia la izquierda, hacia menos infinito." },
            ],
            result: { say: "Siempre primero el extremo de la izquierda." },
          },
        ],
      },
    ],
  },

  // 3 · [−1, 4) ∩ (2, 6] = (2, 4).
  {
    id: "e4b-reales-interseccion",
    setId: "e4b-reales",
    index: 4,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rea4b-inter-simbolo",
            question: "¿Qué significa el símbolo ∩?",
            steps: [
              { say: "Lo leemos como «intersección»: lo que tienen en común." },
              { say: "Buscamos los números que están en los dos intervalos a la vez." },
            ],
            result: { say: "La intersección es la parte común." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rea4b-inter-dibujo",
            question: "¿Cómo veo la parte común en el dibujo?",
            steps: [
              { say: "Pintamos el primero de −1 a 4 y el segundo de 2 a 6, a distinta altura." },
              { say: "Miramos dónde hay pintura en los dos: de 2 a 4." },
            ],
            result: { say: "La parte común va de 2 a 4." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rea4b-inter-extremos",
            question: "¿Por qué ni el 2 ni el 4 están incluidos?",
            steps: [
              { say: "Miramos el 2: el segundo intervalo lo deja fuera con paréntesis." },
              { say: "Miramos el 4: el primero lo deja fuera con paréntesis." },
              { say: "Exigimos que esté en los dos para entrar en la intersección, así que ninguno entra." },
            ],
            result: { say: "Basta con que un intervalo excluya el extremo para que quede fuera." },
          },
          {
            id: "rea4b-inter-union",
            question: "¿Y si fuera la unión?",
            steps: [
              { say: "Juntamos todo lo que está en alguno de los dos: de −1 a 6." },
              { say: "Incluimos el −1 y el 6, porque cada uno lleva corchete en su intervalo.", tex: String.raw`[-1,\ 6]` },
            ],
            result: { say: "La unión sería [−1, 6]." },
          },
        ],
      },
    ],
  },

  // 4 · √2 · ∛2 = ⁶√32.
  {
    id: "e4b-reales-indices",
    setId: "e4b-reales",
    index: 5,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "rea4b-ind-no-directo",
            question: "¿Por qué no se pueden multiplicar directamente?",
            steps: [
              { say: "Recordamos que para multiplicar radicales juntando lo de dentro necesitamos el mismo índice." },
              { say: "Vemos que aquí uno es cuadrado y otro cúbico." },
            ],
            result: { say: "Con índices distintos hay que transformarlos antes." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "rea4b-ind-potencias",
            question: "¿Por qué la raíz cuadrada es elevar a 1/2?",
            steps: [
              { say: "Elevamos 2 a 1/2 al cuadrado y nos da 2, como la raíz.", tex: String.raw`\left(2^{1/2}\right)^2 = 2^{1} = 2` },
              { say: "Hacemos lo mismo con la cúbica: elevar a 1/3." },
            ],
            result: { say: "Raíz de índice n es exponente 1/n." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rea4b-ind-sumar",
            question: "¿Cómo sale 5/6?",
            steps: [
              { say: "Ponemos denominador común 6.", tex: String.raw`\frac{1}{2} = \frac{3}{6} \qquad \frac{1}{3} = \frac{2}{6}` },
              { say: "Sumamos.", tex: String.raw`\frac{3}{6} + \frac{2}{6} = \frac{5}{6}` },
            ],
            result: { say: "1/2 + 1/3 = 5/6." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rea4b-ind-volver",
            question: "¿Cómo se vuelve a raíz?",
            steps: [
              { say: "Ponemos el denominador como índice y el numerador como exponente de dentro.", tex: String.raw`2^{5/6} = \sqrt[6]{2^5}` },
              { say: "Calculamos 2 elevado a 5.", tex: String.raw`2^5 = 32` },
            ],
            result: { say: "Nos queda la raíz sexta de 32." },
          },
          {
            id: "rea4b-ind-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos con decimales.", tex: String.raw`1{,}414 \cdot 1{,}260 \approx 1{,}782 \qquad \sqrt[6]{32} \approx 1{,}782` },
            ],
            result: { say: "Coinciden." },
          },
        ],
      },
    ],
  },

  // 5 · (2 + √3)/(2 − √3) = 7 + 4√3.
  {
    id: "e4b-reales-conjugado",
    setId: "e4b-reales",
    index: 8,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rea4b-conj-cual",
            question: "¿Cuál es el conjugado de 2 − √3?",
            steps: [
              { say: "Cambiamos el signo del medio y nos queda 2 + raíz de 3." },
              { say: "Multiplicamos arriba y abajo por él, para no cambiar el valor." },
            ],
            result: { say: "El conjugado es 2 + raíz de 3." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rea4b-conj-arriba",
            question: "¿Cómo sale 4 + 4√3 + 3 arriba?",
            steps: [
              { say: "Usamos el cuadrado de una suma: primero al cuadrado, más el doble del producto, más el segundo al cuadrado." },
              { say: "Calculamos cada parte.", tex: String.raw`2^2 = 4 \qquad 2 \cdot 2 \cdot \sqrt{3} = 4\sqrt{3} \qquad (\sqrt{3})^2 = 3` },
            ],
            result: { say: "(2 + raíz de 3)² = 4 + 4raíz de 3 + 3." },
          },
          {
            id: "rea4b-conj-abajo",
            question: "¿Y por qué abajo queda 4 − 3?",
            steps: [
              { say: "Usamos suma por diferencia: cuadrado del primero menos cuadrado del segundo.", tex: String.raw`2^2 - (\sqrt{3})^2 = 4 - 3` },
            ],
            result: { say: "Abajo queda 1." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rea4b-conj-final",
            question: "¿Cómo sale 7 + 4√3?",
            steps: [
              { say: "Sumamos los números de arriba.", tex: String.raw`4 + 3 = 7` },
              { say: "Dividimos entre 1, que no cambia nada." },
            ],
            result: { say: "7 + 4raíz de 3." },
          },
        ],
      },
    ],
  },

  // 6 · Tierra / Luna ≈ 81,2.
  {
    id: "e4b-reales-tierra-luna",
    setId: "e4b-reales",
    index: 9,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rea4b-tl-dividir",
            question: "¿Por qué dividimos?",
            steps: [
              { say: "Preguntamos cuántas veces cabe la masa de la Luna en la de la Tierra: eso es una división." },
            ],
            result: { say: "«Cuántas veces mayor» se responde dividiendo." },
          },
          {
            id: "rea4b-tl-exponente",
            question: "¿Por qué queda 10²?",
            steps: [
              { say: "Restamos los exponentes al dividir potencias de 10.", tex: String.raw`10^{24} : 10^{22} = 10^{24 - 22} = 10^2` },
            ],
            result: { say: "24 − 22 = 2." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rea4b-tl-cuenta",
            question: "¿Cómo sale 81,2?",
            steps: [
              { say: "Dividimos con la calculadora.", tex: String.raw`5{,}97 : 7{,}35 \approx 0{,}812` },
              { say: "Multiplicamos por 100, que mueve la coma dos lugares.", tex: String.raw`0{,}812 \cdot 100 = 81{,}2` },
            ],
            result: { say: "La Tierra tiene unas 81 veces la masa de la Luna." },
          },
          {
            id: "rea4b-tl-cifras",
            question: "¿Por qué tres cifras significativas?",
            steps: [
              { say: "Miramos los datos: 5,97 y 7,35 tienen tres cifras cada uno." },
              { say: "No damos más precisión de la que tienen los datos." },
            ],
            result: { say: "El resultado no puede ser más preciso que los datos." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-reales-error-pi",
    setId: "e4b-reales",
    index: 2,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rb4-error-pi-1a",
            question: "¿Por qué el valor absoluto?",
            steps: [
              { say: "Medimos cuánto nos equivocamos, sin importar si nos pasamos o nos quedamos cortos." },
            ],
            result: { say: "Siempre positivo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rb4-error-pi-2a",
            question: "¿Para qué sirve el relativo?",
            steps: [
              { say: "Comparamos errores de cosas de distinto tamaño: un milímetro en una hormiga no es igual que en un edificio." },
            ],
            result: { say: "Error relativo = absoluto : valor real." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rb4-error-pi-3a",
            question: "¿Es mucho un 0,05 %?",
            steps: [
              { say: "Lo comparamos: es equivocarnos medio euro en mil euros." },
            ],
            result: { say: "Para casi todo, 3,14 basta." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-reales-simplificar",
    setId: "e4b-reales",
    index: 3,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rb4-simplificar-1a",
            question: "¿Por qué se simplifica el exponente?",
            steps: [
              { say: "Dividimos 4 y 6 entre 2, como en cualquier fracción: el número no cambia." },
            ],
            result: { say: "a^(2/3)." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rb4-simplificar-2a",
            question: "¿Por qué 9 = 3²?",
            steps: [
              { say: "Buscamos una potencia cuyo exponente tenga divisores comunes con el índice 4." },
            ],
            result: { say: "3^(2/4) = 3^(1/2)." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-reales-cuadrado-binomio",
    setId: "e4b-reales",
    index: 6,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rb4-cuadrado-binomio-1a",
            question: "¿Por qué no es 12 − 1?",
            steps: [
              { say: "Recordamos que el cuadrado de una resta tiene tres términos: falta el doble producto." },
            ],
            result: { say: "(a − b)² = a² − 2ab + b²." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rb4-cuadrado-binomio-2a",
            question: "¿Por qué 4 · 3?",
            steps: [
              { say: "Elevamos el 2 al cuadrado, 4, y la raíz de 3 al cuadrado, 3." },
            ],
            result: { say: "12." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rb4-cuadrado-binomio-3a",
            question: "¿Se puede juntar 13 con 4√3?",
            steps: [
              { say: "Comprobamos que no son semejantes: uno lleva raíz y el otro no." },
            ],
            result: { say: "Se queda así." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-reales-luz-sol",
    setId: "e4b-reales",
    index: 7,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rb4-luz-sol-1a",
            question: "¿Por qué 500?",
            steps: [
              { say: "Multiplicamos 8 minutos por 60 y sumamos los 20 segundos." },
            ],
            result: { say: "500 s." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rb4-luz-sol-2a",
            question: "¿Por qué 10⁷?",
            steps: [
              { say: "Sumamos los exponentes: 5 + 2." },
            ],
            result: { say: "15 · 10 elevado a 7." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rb4-luz-sol-3a",
            question: "¿Por qué cambia a 10⁸?",
            steps: [
              { say: "Dejamos delante un número entre 1 y 10: dividimos 15 entre 10 y sumamos 1 al exponente." },
            ],
            result: { say: "1,5 · 10 elevado a 8 km." },
          },
        ],
      },
    ],
  },
];
