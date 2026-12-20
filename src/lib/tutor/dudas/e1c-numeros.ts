import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º de Bachillerato CCSS: dudas de alumno de cada ejercicio del cuaderno `e1c-numeros`
 * (`src/components/lesson/notebook/ejercicios/ccss1/NumerosEjercicios.tsx`). Una entrada por ejercicio, con `index`
 * desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1C_NUMEROS: ExerciseDoubts[] = [
  // 1 · |x + 1| ≤ 3 → [−4, 2].
  {
    id: "e1c-numeros-valor-absoluto",
    setId: "e1c-numeros",
    index: 0,
    course: "1.º de Bachillerato CCSS",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "num1c-abs-menos1",
            question: "¿Por qué es la distancia a −1 y no a 1?",
            steps: [
              { say: "Recordamos que |x − a| es la distancia de x a a." },
              { say: "Escribimos x + 1 como una resta.", tex: String.raw`x + 1 = x - (-1)` },
            ],
            result: { say: "El centro es −1: el signo de dentro se cambia." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "num1c-abs-doble",
            question: "¿De dónde sale −3 ≤ x + 1 ≤ 3?",
            steps: [
              { say: "Pensamos qué números tienen valor absoluto como mucho 3: los que van de −3 a 3." },
              { say: "Aplicamos eso a x + 1." },
            ],
            result: { say: "«Valor absoluto como mucho 3» es «entre −3 y 3»." },
          },
          {
            id: "num1c-abs-restar",
            question: "¿Por qué restamos 1 en los tres lados?",
            steps: [
              { say: "Queremos dejar x sola en el medio." },
              { say: "Restamos 1 a las tres partes para que la desigualdad siga siendo cierta.", tex: String.raw`-3 - 1 \leq x \leq 3 - 1` },
            ],
            result: { say: "Nos queda −4 ≤ x ≤ 2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "num1c-abs-corchetes",
            question: "¿Por qué corchetes?",
            steps: [
              { say: "Comprobamos el −4: |−4 + 1| = 3, y 3 ≤ 3 es cierto, así que entra." },
              { say: "Usamos corchete para los extremos que entran." },
            ],
            result: { say: "Con «menor o igual», los extremos están incluidos." },
          },
        ],
      },
    ],
  },

  // 2 · (2⁻³ · 4²) : 8⁻¹ = 16.
  {
    id: "e1c-numeros-potencias",
    setId: "e1c-numeros",
    index: 1,
    course: "1.º de Bachillerato CCSS",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "num1c-pot-base2",
            question: "¿Por qué 4² = 2⁴?",
            steps: [
              { say: "Escribimos 4 como 2 al cuadrado.", tex: String.raw`4^2 = (2^2)^2` },
              { say: "Multiplicamos los exponentes, porque es potencia de potencia.", tex: String.raw`(2^2)^2 = 2^4` },
            ],
            result: { say: "Los dos valen 16." },
          },
          {
            id: "num1c-pot-8",
            question: "¿Y 8⁻¹ = 2⁻³?",
            steps: [
              { say: "Escribimos 8 como 2 al cubo y multiplicamos exponentes.", tex: String.raw`(2^3)^{-1} = 2^{-3}` },
            ],
            result: { say: "Los dos valen 1/8." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "num1c-pot-exponentes",
            question: "¿Por qué −3 + 4 − (−3)?",
            steps: [
              { say: "Sumamos los exponentes del producto: −3 + 4." },
              { say: "Restamos el del divisor, que es −3.", tex: String.raw`-3 + 4 - (-3) = -3 + 4 + 3 = 4` },
            ],
            result: { say: "Restar −3 es sumar 3: exponente 4." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "num1c-pot-comprobar",
            question: "¿Cómo lo compruebo con números?",
            steps: [
              { say: "Calculamos cada parte.", tex: String.raw`\frac{1}{8} \cdot 16 = 2 \qquad 2 : \frac{1}{8} = 16` },
            ],
            result: { say: "Sale 16." },
          },
        ],
      },
    ],
  },

  // 3 · 27^(2/3) = 9; 16^(−3/4) = 1/8.
  {
    id: "e1c-numeros-exponente-racional",
    setId: "e1c-numeros",
    index: 4,
    course: "1.º de Bachillerato CCSS",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "num1c-rac-indice",
            question: "¿Por qué el denominador es el índice?",
            steps: [
              { say: "Recordamos que elevar a 1/3 es hacer la raíz cúbica: al elevar al cubo, vuelve el número." },
              { say: "Separamos el exponente.", tex: String.raw`27^{2/3} = \left(27^{1/3}\right)^2` },
            ],
            result: { say: "Numerador: potencia; denominador: raíz." },
          },
          {
            id: "num1c-rac-27",
            question: "¿Por qué la raíz cúbica de 27 es 3?",
            steps: [
              { say: "Buscamos un número que multiplicado tres veces dé 27.", tex: String.raw`3 \cdot 3 \cdot 3 = 27` },
            ],
            result: { say: "Es 3, y 3² = 9." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "num1c-rac-negativo",
            question: "¿Qué hace el signo menos del exponente?",
            steps: [
              { say: "Pasamos al inverso y nos quedamos con el exponente positivo.", tex: String.raw`16^{-3/4} = \frac{1}{16^{3/4}}` },
              { say: "Calculamos la raíz cuarta de 16 y la elevamos al cubo.", tex: String.raw`\sqrt[4]{16} = 2 \qquad 2^3 = 8` },
            ],
            result: { say: "El menos da la vuelta: 1/8." },
          },
        ],
      },
    ],
  },

  // 4 · 6/(√5 − √2) = 2(√5 + √2).
  {
    id: "e1c-numeros-racionalizar",
    setId: "e1c-numeros",
    index: 5,
    course: "1.º de Bachillerato CCSS",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "num1c-racz-conjugado",
            question: "¿Por qué el conjugado y no una de las raíces?",
            steps: [
              { say: "Probamos con raíz de 5 y vemos que sigue quedando una raíz abajo.", tex: String.raw`(\sqrt{5} - \sqrt{2})\sqrt{5} = 5 - \sqrt{10}` },
              { say: "Usamos el conjugado, que cambia el signo del medio y elimina las dos raíces." },
            ],
            result: { say: "Con dos términos abajo, el conjugado." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "num1c-racz-suma-dif",
            question: "¿Por qué abajo queda 5 − 2?",
            steps: [
              { say: "Usamos suma por diferencia: cuadrado del primero menos cuadrado del segundo.", tex: String.raw`(\sqrt{5})^2 - (\sqrt{2})^2 = 5 - 2 = 3` },
            ],
            result: { say: "Los términos cruzados se anulan y queda 3." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "num1c-racz-simplificar",
            question: "¿Cómo se simplifica?",
            steps: [
              { say: "Dividimos el 6 de fuera del paréntesis entre el 3.", tex: String.raw`\frac{6}{3} = 2` },
              { say: "Dejamos el paréntesis como está." },
            ],
            result: { say: "Nos queda 2(raíz de 5 + raíz de 2)." },
          },
        ],
      },
    ],
  },

  // 5 · log 40 ≈ 1,602; log 0,5 ≈ −0,301.
  {
    id: "e1c-numeros-logaritmos",
    setId: "e1c-numeros",
    index: 7,
    course: "1.º de Bachillerato CCSS",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "num1c-log-producto",
            question: "¿Por qué el logaritmo de un producto es una suma?",
            steps: [
              { say: "Recordamos que el logaritmo es un exponente." },
              { say: "Multiplicamos potencias de la misma base sumando exponentes; por eso los logaritmos se suman.", tex: String.raw`\log(a \cdot b) = \log a + \log b` },
            ],
            result: { say: "Producto dentro, suma fuera." },
          },
          {
            id: "num1c-log-2log2",
            question: "¿De dónde sale 2 log 2?",
            steps: [
              { say: "Escribimos 4 como 2 al cuadrado.", tex: String.raw`\log 4 = \log 2^2` },
              { say: "Bajamos el exponente multiplicando.", tex: String.raw`\log 2^2 = 2\log 2` },
            ],
            result: { say: "log 4 = 2 log 2." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "num1c-log-10",
            question: "¿Por qué log 10 = 1?",
            steps: [
              { say: "Nos preguntamos a qué hay que elevar 10 para obtener 10: a 1.", tex: String.raw`10^1 = 10` },
            ],
            result: { say: "El logaritmo decimal de 10 es 1." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "num1c-log-inverso",
            question: "¿Por qué log(1/2) = −log 2?",
            steps: [
              { say: "Escribimos 1/2 como potencia de exponente −1.", tex: String.raw`\frac{1}{2} = 2^{-1}` },
              { say: "Bajamos el exponente.", tex: String.raw`\log 2^{-1} = -\log 2` },
            ],
            result: { say: "El logaritmo del inverso cambia de signo." },
          },
          {
            id: "num1c-log-negativo",
            question: "¿Puede ser negativo un logaritmo?",
            steps: [
              { say: "Vemos que 0,5 es menor que 1, y para escribirlo como potencia de 10 nos hace falta un exponente negativo." },
            ],
            result: { say: "Sí: los números entre 0 y 1 tienen logaritmo negativo." },
          },
        ],
      },
    ],
  },

  // 6 · 2ˣ = 50 → x ≈ 5,64.
  {
    id: "e1c-numeros-exponencial",
    setId: "e1c-numeros",
    index: 8,
    course: "1.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "num1c-exp-estimar",
            question: "¿Más o menos cuánto tiene que dar?",
            steps: [
              { say: "Calculamos potencias de 2 cercanas.", tex: String.raw`2^5 = 32 \qquad 2^6 = 64` },
              { say: "Vemos que 50 está entre las dos: x está entre 5 y 6." },
            ],
            result: { say: "Esperamos un número entre 5 y 6." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "num1c-exp-por-que-log",
            question: "¿Por qué tomamos logaritmos?",
            steps: [
              { say: "Tenemos la incógnita en el exponente y no la podemos despejar con sumas o divisiones." },
              { say: "Usamos que el logaritmo baja el exponente multiplicando.", tex: String.raw`\log 2^x = x \log 2` },
            ],
            result: { say: "El logaritmo saca la x del exponente." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "num1c-exp-despejar",
            question: "¿Se puede simplificar log 50 / log 2 como 50/2?",
            steps: [
              { say: "Calculamos los dos y vemos que no.", tex: String.raw`\frac{\log 50}{\log 2} \approx 5{,}64 \qquad \frac{50}{2} = 25` },
            ],
            result: { say: "No: los logaritmos no se simplifican así." },
          },
          {
            id: "num1c-exp-comprobar",
            question: "¿Cómo compruebo 5,64?",
            steps: [
              { say: "Calculamos 2 elevado a 5,64 con la calculadora.", tex: String.raw`2^{5{,}64} \approx 49{,}9` },
            ],
            result: { say: "Sale casi 50; la diferencia es por redondear." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-numeros-deuda",
    setId: "e1c-numeros",
    index: 2,
    course: "1.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "nuc1-deuda-1a",
            question: "¿Por qué 10⁵?",
            steps: [
              { say: "Restamos los exponentes al dividir: 12 − 7." },
            ],
            result: { say: "10 elevado a 5." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "nuc1-deuda-2a",
            question: "¿Por qué cambia el exponente?",
            steps: [
              { say: "Dejamos delante un número entre 1 y 10: multiplicamos 0,333 por 10 y restamos 1 al exponente." },
            ],
            result: { say: "3,33 · 10 elevado a 4." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-numeros-definicion-log",
    setId: "e1c-numeros",
    index: 3,
    course: "1.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "nuc1-definicion-log-1a",
            question: "¿Qué es un logaritmo?",
            steps: [
              { say: "Preguntamos: ¿a qué número elevamos 2 para que salga 32?" },
            ],
            result: { say: "Es un exponente." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "nuc1-definicion-log-2a",
            question: "¿Por qué negativo?",
            steps: [
              { say: "Recordamos que un exponente negativo da el inverso: 3 elevado a −2 es 1/9." },
            ],
            result: { say: "−2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "nuc1-definicion-log-3a",
            question: "¿Qué base es log?",
            steps: [
              { say: "Leemos log sin número: es el logaritmo decimal, de base 10." },
            ],
            result: { say: "−3." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-numeros-radicales",
    setId: "e1c-numeros",
    index: 6,
    course: "1.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "nuc1-radicales-1a",
            question: "¿Cómo sé qué extraer?",
            steps: [
              { say: "Buscamos el mayor cuadrado que divide a cada número." },
            ],
            result: { say: "25, 9 y 4." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "nuc1-radicales-2a",
            question: "¿Por qué 6?",
            steps: [
              { say: "Multiplicamos el 2 de delante por el 3 que ha salido de raíz de 18." },
            ],
            result: { say: "5 − 6 + 2 = 1." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-numeros-duplicar",
    setId: "e1c-numeros",
    index: 9,
    course: "1.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "nuc1-duplicar-1a",
            question: "¿Por qué no 50 años?",
            steps: [
              { say: "Comprobamos que cada año crece el 2 % de lo que ya hay, que es cada vez más." },
            ],
            result: { say: "Crecimiento compuesto." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "nuc1-duplicar-2a",
            question: "¿Para qué el logaritmo?",
            steps: [
              { say: "Usamos que el logaritmo de una potencia es el exponente por el logaritmo de la base." },
            ],
            result: { say: "t = log 2 / log 1,02." },
          },
        ],
      },
    ],
  },
];
