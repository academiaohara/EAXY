import type { ExerciseDoubts } from "../doubts";

/**
 * 3.º ESO: dudas de alumno de cada ejercicio del cuaderno `e3e-potencias`
 * (`src/components/lesson/notebook/ejercicios/eso3/PotenciasEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E3E_POTENCIAS: ExerciseDoubts[] = [
  // 1 · 2⁻³ = 1/8 y (2/3)⁻² = 9/4.
  {
    id: "e3e-potencias-negativo",
    setId: "e3e-potencias",
    index: 0,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pot3-neg-que-es",
            question: "¿Qué significa un exponente negativo?",
            steps: [
              { say: "Miramos la serie de potencias de 2: cada vez que bajamos el exponente, dividimos entre 2.", tex: String.raw`2^2 = 4 \qquad 2^1 = 2 \qquad 2^0 = 1` },
              { say: "Seguimos bajando y nos salen fracciones.", tex: String.raw`2^{-1} = \frac{1}{2} \qquad 2^{-2} = \frac{1}{4} \qquad 2^{-3} = \frac{1}{8}` },
            ],
            result: { say: "Exponente negativo: uno partido por la potencia positiva." },
          },
          {
            id: "pot3-neg-no-negativo",
            question: "¿Entonces 2⁻³ no es −8?",
            steps: [
              { say: "Comprobamos que el signo menos del exponente no hace negativo el resultado." },
              { say: "Vemos que 1/8 es positivo y pequeño." },
            ],
            result: { say: "No: el exponente negativo da una fracción, no un número negativo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pot3-neg-vuelta",
            question: "¿Por qué se le da la vuelta a la fracción?",
            steps: [
              { say: "Aplicamos lo mismo: el inverso de 2/3 es 3/2." },
              { say: "Elevamos al cuadrado arriba y abajo.", tex: String.raw`\left(\frac{3}{2}\right)^{2} = \frac{3^2}{2^2} = \frac{9}{4}` },
            ],
            result: { say: "Con fracciones, el exponente negativo da la vuelta a la fracción." },
          },
        ],
      },
    ],
  },

  // 2 · (3⁵ · 3⁻²) : 3⁴ = 1/3.
  {
    id: "e3e-potencias-operar",
    setId: "e3e-potencias",
    index: 1,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pot3-op-sumar",
            question: "¿Por qué se suman los exponentes al multiplicar?",
            steps: [
              { say: "Escribimos 3 a la quinta como cinco treses multiplicados y 3 al cuadrado como dos.", tex: String.raw`3^5 \cdot 3^2 = (3 \cdot 3 \cdot 3 \cdot 3 \cdot 3) \cdot (3 \cdot 3) = 3^7` },
              { say: "Contamos los treses: 5 + 2 = 7." },
            ],
            result: { say: "Multiplicar potencias de la misma base es sumar exponentes." },
          },
          {
            id: "pot3-op-menos2",
            question: "¿Cómo se suma 5 + (−2)?",
            steps: [
              { say: "Sumamos un negativo, que es restar.", tex: String.raw`5 + (-2) = 5 - 2 = 3` },
            ],
            result: { say: "Nos queda 3³." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pot3-op-restar",
            question: "¿Por qué se restan al dividir?",
            steps: [
              { say: "Escribimos la división como fracción y tachamos treses arriba y abajo.", tex: String.raw`\frac{3 \cdot 3 \cdot 3}{3 \cdot 3 \cdot 3 \cdot 3} = \frac{1}{3}` },
              { say: "Vemos que nos sobra un 3 abajo: es 3 elevado a −1.", tex: String.raw`3^{3 - 4} = 3^{-1}` },
            ],
            result: { say: "Dividir potencias de la misma base es restar exponentes." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pot3-op-un-tercio",
            question: "¿Por qué 3⁻¹ es 1/3?",
            steps: [
              { say: "Aplicamos la regla del exponente negativo: uno partido por la potencia.", tex: String.raw`3^{-1} = \frac{1}{3^1} = \frac{1}{3}` },
            ],
            result: { say: "3⁻¹ = 1/3." },
          },
        ],
      },
    ],
  },

  // 3 · 0,000045 = 4,5 · 10⁻⁵; 230 000 000 = 2,3 · 10⁸.
  {
    id: "e3e-potencias-cientifica",
    setId: "e3e-potencias",
    index: 2,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "pot3-cient-que-es",
            question: "¿Qué es la notación científica?",
            steps: [
              { say: "Escribimos el número como uno entre 1 y 10 por una potencia de 10." },
              { say: "Lo usamos para números muy grandes o muy pequeños, que tienen muchos ceros." },
            ],
            result: { say: "Un número con una sola cifra delante de la coma, por 10 elevado a algo." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "pot3-cient-contar",
            question: "¿Cómo cuento los lugares?",
            steps: [
              { say: "Movemos la coma hasta dejarla justo detrás del 4." },
              { say: "Contamos los saltos: 0,000045 → 4,5 son cinco saltos." },
            ],
            result: { say: "Cinco lugares: exponente 5." },
          },
          {
            id: "pot3-cient-negativo",
            question: "¿Por qué el exponente es negativo?",
            steps: [
              { say: "Vemos que el número es menor que 1: es muy pequeño." },
              { say: "Para que 4,5 se haga pequeño lo dividimos entre 10 cinco veces: es multiplicar por 10 elevado a −5." },
            ],
            result: { say: "Números menores que 1: exponente negativo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pot3-cient-grande",
            question: "¿Por qué ahora es 8?",
            steps: [
              { say: "Contamos las cifras que hay detrás del 2: ocho." },
              { say: "Vemos que el número es grande, así que el exponente es positivo." },
            ],
            result: { say: "Ocho lugares a la izquierda: 10⁸." },
          },
          {
            id: "pot3-cient-23",
            question: "¿Por qué no 23 · 10⁷?",
            steps: [
              { say: "Comprobamos que vale lo mismo, pero 23 tiene dos cifras delante de la coma." },
              { say: "Dejamos una sola cifra, como pide la notación científica." },
            ],
            result: { say: "La regla exige un número entre 1 y 10 delante." },
          },
        ],
      },
    ],
  },

  // 4 · (3 · 10⁵)(4 · 10⁻²) = 1,2 · 10⁴.
  {
    id: "e3e-potencias-operar-cientifica",
    setId: "e3e-potencias",
    index: 3,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pot3-opc-juntar",
            question: "¿Por qué podemos cambiar el orden?",
            steps: [
              { say: "Usamos que en una multiplicación el orden de los factores no cambia el resultado." },
              { say: "Juntamos los números y las potencias de 10 para operar cada grupo." },
            ],
            result: { say: "Porque solo hay multiplicaciones." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pot3-opc-cuenta",
            question: "¿De dónde sale 12 · 10³?",
            steps: [
              { say: "Multiplicamos los números.", tex: String.raw`3 \cdot 4 = 12` },
              { say: "Sumamos los exponentes.", tex: String.raw`5 + (-2) = 3` },
            ],
            result: { say: "12 · 10³." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pot3-opc-ajustar",
            question: "¿Por qué 12 es 1,2 · 10?",
            steps: [
              { say: "Movemos la coma un lugar a la izquierda: 12 pasa a 1,2." },
              { say: "Lo compensamos multiplicando por 10.", tex: String.raw`1{,}2 \cdot 10 = 12` },
              { say: "Sumamos ese 1 al exponente.", tex: String.raw`10^1 \cdot 10^3 = 10^4` },
            ],
            result: { say: "Si la coma va a la izquierda, el exponente sube." },
          },
        ],
      },
    ],
  },

  // 5 · √50 + √8 − √18 = 4√2.
  {
    id: "e3e-potencias-radicales",
    setId: "e3e-potencias",
    index: 4,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "pot3-rad-no-sumar",
            question: "¿Por qué no sumamos 50 + 8 − 18 dentro de una raíz?",
            steps: [
              { say: "Probamos con números fáciles y vemos que no da lo mismo.", tex: String.raw`\sqrt{9} + \sqrt{16} = 7 \qquad \sqrt{25} = 5` },
            ],
            result: { say: "La raíz de una suma no es la suma de las raíces." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "pot3-rad-cuadrado",
            question: "¿Qué es un cuadrado perfecto y por qué 25?",
            steps: [
              { say: "Llamamos cuadrado perfecto al que tiene raíz exacta: 4, 9, 16, 25…" },
              { say: "Buscamos uno que divida a 50: 25, porque 50 = 25 · 2." },
              { say: "Sacamos su raíz fuera.", tex: String.raw`\sqrt{25 \cdot 2} = \sqrt{25} \cdot \sqrt{2} = 5\sqrt{2}` },
            ],
            result: { say: "La raíz de 25 sale fuera como 5." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pot3-rad-8-18",
            question: "¿Cómo salen 2√2 y 3√2?",
            steps: [
              { say: "Separamos 8 como 4 · 2 y sacamos la raíz de 4.", tex: String.raw`\sqrt{4 \cdot 2} = 2\sqrt{2}` },
              { say: "Separamos 18 como 9 · 2 y sacamos la raíz de 9.", tex: String.raw`\sqrt{9 \cdot 2} = 3\sqrt{2}` },
            ],
            result: { say: "En las tres sale raíz de 2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pot3-rad-semejantes",
            question: "¿Por qué ahora sí se pueden sumar?",
            steps: [
              { say: "Vemos que las tres llevan raíz de 2: son como 5x + 2x − 3x." },
              { say: "Operamos los números de delante.", tex: String.raw`5 + 2 - 3 = 4` },
            ],
            result: { say: "Raíces iguales se suman como términos semejantes." },
          },
        ],
      },
    ],
  },

  // 6 · Error de 3,14 frente a π.
  {
    id: "e3e-potencias-error",
    setId: "e3e-potencias",
    index: 5,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pot3-err-absoluto",
            question: "¿Cómo sale 0,0016?",
            steps: [
              { say: "Restamos el valor real menos la aproximación.", tex: String.raw`3{,}14159 - 3{,}14 = 0{,}00159` },
              { say: "Redondeamos a 0,0016." },
            ],
            result: { say: "El error absoluto es unos 0,0016." },
          },
          {
            id: "pot3-err-barras",
            question: "¿Para qué las barras?",
            steps: [
              { say: "Usamos el valor absoluto para que el error salga siempre positivo." },
            ],
            result: { say: "El error mide cuánto nos equivocamos, no hacia qué lado." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pot3-err-relativo",
            question: "¿Para qué sirve el error relativo?",
            steps: [
              { say: "Comparamos el error con el tamaño de lo que medimos." },
              { say: "Vemos que equivocarse en 0,0016 es poco para un número de 3, y mucho para uno de 0,002." },
            ],
            result: { say: "Dice si el error es grande o pequeño en proporción." },
          },
          {
            id: "pot3-err-dividir",
            question: "¿Por qué dividimos entre 3,1416?",
            steps: [
              { say: "Dividimos entre el valor real, que es π, redondeado." },
              { say: "Calculamos.", tex: String.raw`0{,}0016 : 3{,}1416 \approx 0{,}0005` },
            ],
            result: { say: "Unos 0,0005." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pot3-err-porcentaje",
            question: "¿Cómo se pasa a porcentaje?",
            steps: [
              { say: "Multiplicamos por 100.", tex: String.raw`0{,}0005 \cdot 100 = 0{,}05` },
            ],
            result: { say: "Un 0,05 %: cinco centésimas de un 1 %." },
          },
        ],
      },
    ],
  },
];
