import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º Bachillerato · Límites y continuidad: dudas de alumno de cada ejercicio del cuaderno
 * `e2b-limites` (`src/components/lesson/notebook/ejercicios/bach2/`). Una entrada por ejercicio,
 * con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2B_LIMITES: ExerciseDoubts[] = [
  /* 0 · 0/0 con raíces: (√(x + 4) − 2)/x en x = 0 → 1/4. */
  {
    id: "e2b-limites-raices",
    setId: "e2b-limites",
    index: 0,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "l2-raices-no-sustituir",
            question: "¿Por qué no sustituimos x = 0 y ya está?",
            steps: [
              { say: "Sustituimos y miramos lo que sale.", tex: String.raw`\frac{\sqrt{0 + 4} - 2}{0} = \frac{2 - 2}{0} = \frac{0}{0}` },
              { say: "Nos sale 0/0: una indeterminación, que no nos dice el valor del límite." },
            ],
            result: { say: "Sustituir es lo primero, pero aquí da 0/0 y hay que transformar la expresión." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "l2-raices-por-que-conjugado",
            question: "¿Por qué multiplicamos por el conjugado?",
            steps: [
              { say: "Buscamos quitar la raíz del numerador, que es la que provoca el 0 de arriba." },
              { say: "Usamos suma por diferencia: al multiplicar a − b por a + b la raíz se eleva al cuadrado.", tex: String.raw`(a - b)(a + b) = a^2 - b^2` },
              { say: "Multiplicamos también abajo, para no cambiar el valor de la fracción." },
            ],
            result: { say: "El conjugado hace desaparecer la raíz de arriba y deja ver el factor x." },
          },
          {
            id: "l2-raices-abajo-sin-operar",
            question: "¿Por qué abajo dejamos el paréntesis sin multiplicar?",
            steps: [
              { say: "Sabemos que arriba nos va a salir una x, y queremos tacharla con la x de abajo." },
              { say: "Si desarrollamos el denominador, esa x queda escondida y no la vemos para simplificar." },
            ],
            result: { say: "Lo dejamos factorizado a propósito: así la x queda a la vista." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "l2-raices-numerador",
            question: "¿De dónde sale x + 4 − 4?",
            steps: [
              { say: "Elevamos la raíz al cuadrado: se va la raíz.", tex: String.raw`\left(\sqrt{x + 4}\right)^2 = x + 4` },
              { say: "Elevamos el 2 al cuadrado y lo restamos.", tex: String.raw`x + 4 - 2^2 = x + 4 - 4 = x` },
            ],
            result: { say: "Arriba solo nos queda x." },
          },
          {
            id: "l2-raices-tachar-x",
            question: "¿Podemos tachar la x si tiende a 0?",
            steps: [
              { say: "Recordamos que en el límite x se acerca a 0, pero no vale 0." },
              { say: "Mientras x no sea 0, x entre x es 1 y podemos simplificar.", tex: String.raw`\frac{x}{x\,(\sqrt{x + 4} + 2)} = \frac{1}{\sqrt{x + 4} + 2}` },
            ],
            result: { say: "Sí: cerca de 0, x no es 0, así que la tachamos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "l2-raices-sustituir",
            question: "¿Por qué ahora abajo sale 2 + 2?",
            steps: [
              { say: "Sustituimos x = 0 en la raíz.", tex: String.raw`\sqrt{0 + 4} = \sqrt{4} = 2` },
              { say: "Le sumamos el 2 del conjugado y ya no sale 0 abajo.", tex: String.raw`\frac{1}{2 + 2} = \frac{1}{4}` },
            ],
            result: { say: "La indeterminación ha desaparecido: el límite es 1/4." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "l2-raices-comprobar",
            question: "¿Cómo compruebo que da 1/4?",
            steps: [
              { say: "Probamos con x = 0,01.", tex: String.raw`\frac{\sqrt{4{,}01} - 2}{0{,}01} \approx \frac{0{,}0025}{0{,}01} \approx 0{,}25` },
              { say: "Vemos que sale casi 0,25, que es 1/4." },
            ],
            result: { say: "Con valores cerca de 0 salimos muy cerca de 0,25." },
          },
          {
            id: "l2-raices-lhopital",
            question: "¿Se podría hacer con L'Hôpital?",
            steps: [
              { say: "Derivamos el numerador y el denominador por separado.", tex: String.raw`\left(\sqrt{x + 4} - 2\right)' = \frac{1}{2\sqrt{x + 4}} \qquad (x)' = 1` },
              { say: "Sustituimos x = 0.", tex: String.raw`\frac{1}{2\sqrt{4}} = \frac{1}{4}` },
            ],
            result: { say: "Sí, y sale lo mismo: 1/4." },
          },
        ],
      },
    ],
  },

  /* 1 · Infinito entre infinito: (3x³ − x)/(2x³ + 5) → 3/2. */
  {
    id: "e2b-limites-infinito",
    setId: "e2b-limites",
    index: 1,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "l2-inf-tipo",
            question: "¿Qué indeterminación es esta?",
            steps: [
              { say: "Vemos que, cuando x crece, el numerador y el denominador crecen sin límite." },
              { say: "Nos queda infinito entre infinito, que puede dar cualquier cosa." },
            ],
            result: { say: "Es una indeterminación infinito entre infinito." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "l2-inf-manda-mayor",
            question: "¿Por qué manda el término de mayor grado?",
            steps: [
              { say: "Probamos con x = 10 en el numerador.", tex: String.raw`3x^3 = 3000 \qquad x = 10` },
              { say: "Dividimos arriba y abajo entre x³ para verlo con rigor.", tex: String.raw`\frac{3 - \frac{1}{x^2}}{2 + \frac{5}{x^3}}` },
              { say: "Hacemos crecer x: las fracciones pequeñas se van a 0.", tex: String.raw`\frac{3 - 0}{2 + 0} = \frac{3}{2}` },
            ],
            result: { say: "Los términos de menor grado se quedan pequeños frente a los de grado 3." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "l2-inf-tachar",
            question: "¿Por qué 3x³ entre 2x³ da 3/2?",
            steps: [
              { say: "Tachamos x³ arriba y abajo: nos quedan los coeficientes.", tex: String.raw`\frac{3x^3}{2x^3} = \frac{3}{2}` },
            ],
            result: { say: "Con grados iguales, el límite es el cociente de los coeficientes principales." },
          },
          {
            id: "l2-inf-otro-grado",
            question: "¿Y si arriba hubiera grado 4?",
            steps: [
              { say: "Nos quedamos con los términos de mayor grado.", tex: String.raw`\frac{3x^4}{2x^3} = \frac{3x}{2}` },
              { say: "Vemos que eso crece sin parar.", tex: String.raw`\lim_{x \to +\infty} \frac{3x}{2} = +\infty` },
            ],
            result: { say: "Si el numerador tiene mayor grado, el límite es infinito." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "l2-inf-grafica",
            question: "¿Qué significa en la gráfica?",
            steps: [
              { say: "Leemos el límite: para x muy grande, la función se acerca a 3/2." },
              { say: "Lo comprobamos con x = 10.", tex: String.raw`\frac{3000 - 10}{2000 + 5} = \frac{2990}{2005} \approx 1{,}49` },
            ],
            result: { say: "Hay una asíntota horizontal en y = 3/2.", tex: String.raw`y = \frac{3}{2}` },
          },
        ],
      },
    ],
  },

  /* 2 · 1 elevado a infinito: (1 + 2/x)^x → e². */
  {
    id: "e2b-limites-numero-e",
    setId: "e2b-limites",
    index: 3,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "l2-e-no-es-1",
            question: "Si 1 elevado a lo que sea es 1, ¿por qué no da 1?",
            steps: [
              { say: "Vemos que la base no es 1: es un poco más que 1, y solo se acerca a 1." },
              { say: "Probamos con valores grandes.", tex: String.raw`1{,}02^{100} \approx 7{,}24 \qquad 1{,}002^{1000} \approx 7{,}37` },
              { say: "Nos sale un número cada vez más cerca de 7,39, no de 1." },
            ],
            result: { say: "Un número un poco mayor que 1 elevado a algo enorme no tiene por qué dar 1: es una indeterminación." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "l2-e-base-a-1",
            question: "¿Cómo sé que la base tiende a 1?",
            steps: [
              { say: "Calculamos el límite de 2/x: 2 entre un número enorme.", tex: String.raw`\frac{2}{x} \to 0` },
              { say: "Sumamos 1 y nos queda que la base tiende a 1, mientras el exponente x crece.", tex: String.raw`1 + \frac{2}{x} \to 1` },
            ],
            result: { say: "Base hacia 1 y exponente hacia infinito: es del tipo 1 elevado a infinito." },
          },
          {
            id: "l2-e-que-tiene-e",
            question: "¿Qué tiene que ver esto con el número e?",
            steps: [
              { say: "Recordamos que el número e se define justo con un límite de este tipo.", tex: String.raw`e = \lim_{x \to +\infty} \left(1 + \frac{1}{x}\right)^x \approx 2{,}718` },
              { say: "Vemos que nuestro límite se parece, con un 2 en lugar de un 1." },
            ],
            result: { say: "Las indeterminaciones 1 elevado a infinito se resuelven llevándolas al número e." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "l2-e-de-donde-formula",
            question: "¿De dónde sale la fórmula con e?",
            steps: [
              { say: "Escribimos el exponente de otra forma, multiplicando y dividiendo por f.", tex: String.raw`(1 + f)^{g} = \left[(1 + f)^{\frac{1}{f}}\right]^{f \cdot g}` },
              { say: "Vemos que, como f tiende a 0, lo de dentro del corchete es como la definición de e.", tex: String.raw`(1 + f)^{\frac{1}{f}} \to e` },
              { say: "Nos queda e elevado al límite de f por g." },
            ],
            result: { say: "La fórmula es la definición de e, reorganizada.", tex: String.raw`e^{\lim f \cdot g}` },
          },
          {
            id: "l2-e-quien-es-f",
            question: "¿Quiénes son f y g aquí?",
            steps: [
              { say: "Tomamos como f lo que se suma al 1 en la base.", tex: String.raw`f = \frac{2}{x}` },
              { say: "Tomamos como g el exponente.", tex: String.raw`g = x` },
            ],
            result: { say: "f es lo que acompaña al 1 y g es el exponente." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "l2-e-producto",
            question: "¿Por qué 2/x por x da 2?",
            steps: [
              { say: "Multiplicamos: la x de arriba se va con la de abajo.", tex: String.raw`\frac{2}{x} \cdot x = 2` },
              { say: "Como ya no depende de x, el límite es 2 y nos queda e al cuadrado." },
            ],
            result: { say: "El exponente vale 2, así que el límite es e².", tex: String.raw`e^2 \approx 7{,}39` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "l2-e-otro-numero",
            question: "¿Y si fuera 1 + 3/x?",
            steps: [
              { say: "Calculamos el nuevo producto del exponente.", tex: String.raw`\frac{3}{x} \cdot x = 3` },
            ],
            result: { say: "Saldría e³: el número de arriba pasa al exponente.", tex: String.raw`\lim_{x \to +\infty} \left(1 + \frac{3}{x}\right)^x = e^3` },
          },
        ],
      },
    ],
  },

  /* 3 · Tipos de discontinuidad: (x² − 1)/(x − 1) en 1 y 1/x en 0. */
  {
    id: "e2b-limites-discontinuidad",
    setId: "e2b-limites",
    index: 4,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "l2-disc-tipos",
            question: "¿Qué tipos de discontinuidad hay?",
            steps: [
              { say: "Llamamos evitable a la que tiene límite finito, pero falta el punto o está en otro sitio." },
              { say: "Llamamos de salto finito a la que tiene los dos laterales finitos pero distintos." },
              { say: "Llamamos de salto infinito a la que tiene algún lateral infinito." },
            ],
            result: { say: "Evitable, salto finito y salto infinito: lo decide el límite en el punto." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "l2-disc-sale-2",
            question: "¿Cómo sale el 2?",
            steps: [
              { say: "Factorizamos x² − 1 como diferencia de cuadrados.", tex: String.raw`x^2 - 1 = (x - 1)(x + 1)` },
              { say: "Tachamos x − 1 y sustituimos x = 1.", tex: String.raw`x + 1 = 1 + 1 = 2` },
            ],
            result: { say: "El límite en x = 1 existe y vale 2." },
          },
          {
            id: "l2-disc-evitable",
            question: "¿Por qué es evitable si f(1) no existe?",
            steps: [
              { say: "Vemos que la gráfica es la recta y = x + 1 con un solo punto que falta: (1, 2)." },
              { say: "Rellenamos ese hueco definiendo f(1) = 2, y la función queda continua." },
            ],
            result: { say: "Es evitable porque se arregla poniendo un solo punto: el límite existe y es finito." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "l2-disc-mas-menos",
            question: "¿Qué significa el ± en ese límite?",
            steps: [
              { say: "Calculamos por la izquierda, con x negativo y pequeño.", tex: String.raw`\frac{1}{-0{,}01} = -100` },
              { say: "Calculamos por la derecha, con x positivo y pequeño.", tex: String.raw`\frac{1}{0{,}01} = 100` },
              { say: "Resumimos los dos laterales en una línea: por la izquierda menos infinito y por la derecha más infinito." },
            ],
            result: { say: "El ± de arriba va con el ± de abajo: cada lado tiende a un infinito distinto." },
          },
          {
            id: "l2-disc-inevitable",
            question: "¿Por qué esta no se puede evitar?",
            steps: [
              { say: "Intentamos rellenar el punto x = 0 con algún valor, como hicimos con f." },
              { say: "Vemos que no hay valor que sirva: la función se va a infinito a los dos lados." },
            ],
            result: { say: "Sin límite finito no hay hueco que rellenar: es inevitable, de salto infinito." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "l2-disc-salto-finito",
            question: "¿Cómo sería una de salto finito?",
            steps: [
              { say: "Tomamos una función a trozos que vale 1 a la izquierda de 0 y 2 a la derecha." },
              { say: "Calculamos los laterales: los dos son finitos, pero distintos.", tex: String.raw`\lim_{x \to 0^-} h = 1 \qquad \lim_{x \to 0^+} h = 2` },
            ],
            result: { say: "Un escalón entre dos alturas finitas es un salto finito." },
          },
        ],
      },
    ],
  },

  /* 4 · Continuidad con un parámetro: eˣ si x ≤ 0, x + a si x > 0 → a = 1. */
  {
    id: "e2b-limites-parametro",
    setId: "e2b-limites",
    index: 6,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "l2-param-solo-0",
            question: "¿Por qué solo hay que estudiar x = 0?",
            steps: [
              { say: "Vemos que la exponencial y la recta son continuas en todos los reales." },
              { say: "Nos queda solo el punto donde cambiamos de fórmula, x = 0." },
            ],
            result: { say: "El único punto peligroso es donde se juntan los trozos." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "l2-param-e-cero",
            question: "¿Por qué e elevado a 0 da 1?",
            steps: [
              { say: "Recordamos que cualquier número distinto de 0 elevado a 0 vale 1.", tex: String.raw`e^0 = 1` },
            ],
            result: { say: "Por eso la exponencial pasa siempre por el punto (0, 1)." },
          },
          {
            id: "l2-param-f0",
            question: "¿Por qué f(0) se calcula con la exponencial?",
            steps: [
              { say: "Leemos las condiciones: el primer trozo es para x menor o igual que 0.", tex: String.raw`x \le 0` },
              { say: "Como el 0 entra en ese trozo, usamos la exponencial.", tex: String.raw`f(0) = e^0 = 1` },
            ],
            result: { say: "El «igual» decide en qué trozo cae el 0." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "l2-param-sale-a",
            question: "¿Por qué el límite por la derecha es a?",
            steps: [
              { say: "Usamos el trozo x + a, que es el de los x mayores que 0." },
              { say: "Como es un polinomio, sustituimos x = 0.", tex: String.raw`0 + a = a` },
            ],
            result: { say: "Por la derecha la función llega a la altura a." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "l2-param-igualar",
            question: "¿Por qué igualamos y sale a = 1?",
            steps: [
              { say: "Pedimos que los dos laterales y el valor coincidan, para que no haya salto." },
              { say: "Igualamos la izquierda, 1, con la derecha, a.", tex: String.raw`1 = a` },
            ],
            result: { say: "Con a = 1 los dos trozos se juntan en (0, 1)." },
          },
          {
            id: "l2-param-otro-a",
            question: "¿Qué pasaría con a = 3?",
            steps: [
              { say: "Calculamos los laterales: por la izquierda 1 y por la derecha 3." },
              { say: "Vemos que son finitos y distintos: hay un salto de 2 unidades." },
            ],
            result: { say: "Con a distinto de 1 hay una discontinuidad de salto finito." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "l2-param-derivable",
            question: "Con a = 1, ¿es también derivable en 0?",
            steps: [
              { say: "Derivamos cada trozo.", tex: String.raw`(e^x)' = e^x \qquad (x + 1)' = 1` },
              { say: "Calculamos las derivadas laterales en 0.", tex: String.raw`f'(0^-) = e^0 = 1 \qquad f'(0^+) = 1` },
              { say: "Vemos que coinciden: los dos trozos llegan con la misma pendiente." },
            ],
            result: { say: "Sí: con a = 1 es continua y además derivable en 0, sin pico." },
          },
        ],
      },
    ],
  },

  /* 5 · Bolzano: cos x = x en (0, π/2). */
  {
    id: "e2b-limites-bolzano",
    setId: "e2b-limites",
    index: 7,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "l2-bolzano-no-despejar",
            question: "¿Por qué no despejamos x directamente?",
            steps: [
              { say: "Vemos que x aparece dentro de un coseno y fuera: no hay operación que la despeje." },
              { say: "Usamos Bolzano para asegurar que existe solución, aunque no la calculemos." },
            ],
            result: { say: "No sabemos resolverla con fórmulas, pero sí demostrar que tiene solución." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "l2-bolzano-un-lado",
            question: "¿Por qué pasamos todo a un lado?",
            steps: [
              { say: "Restamos x a los dos lados de la ecuación.", tex: String.raw`\cos x = x \iff \cos x - x = 0` },
              { say: "Así buscamos un cero de una función, que es lo que trata Bolzano." },
            ],
            result: { say: "Una solución de cos x = x es un cero de f(x) = cos x − x." },
          },
          {
            id: "l2-bolzano-continua",
            question: "¿Cómo sé que f es continua?",
            steps: [
              { say: "Vemos que el coseno es continuo en todos los reales, y x también." },
              { say: "Restamos dos funciones continuas y nos sale otra continua." },
            ],
            result: { say: "f es continua en todo ℝ, y en particular en [0, π/2]." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "l2-bolzano-cos-pi-medios",
            question: "¿Por qué el coseno de π/2 es 0?",
            steps: [
              { say: "Pasamos a grados: π/2 radianes son 90°.", tex: String.raw`\frac{\pi}{2} \text{ rad} = 90^\circ` },
              { say: "Miramos la circunferencia unidad: el ángulo de 90° apunta hacia arriba: su coseno, la coordenada horizontal, es 0." },
              { say: "Calculamos f en los dos extremos.", tex: String.raw`f(0) = 1 - 0 = 1 \qquad f\!\left(\tfrac{\pi}{2}\right) = 0 - \tfrac{\pi}{2}` },
            ],
            result: { say: "cos(π/2) = 0, así que f(π/2) = −π/2, negativo." },
          },
          {
            id: "l2-bolzano-radianes",
            question: "¿Por qué trabajamos en radianes?",
            steps: [
              { say: "Comparamos el ángulo con x, que es un número: tienen que medirse igual." },
              { say: "Usamos radianes porque son números sin unidades, y así cos x y x se pueden restar." },
            ],
            result: { say: "En análisis los ángulos van siempre en radianes." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "l2-bolzano-cuanto-vale-c",
            question: "¿Sabemos cuánto vale c?",
            steps: [
              { say: "Vemos que Bolzano solo nos dice que existe. Lo acotamos probando valores." },
              { say: "Calculamos en 0,7 y en 0,8 (en radianes).", tex: String.raw`f(0{,}7) \approx 0{,}06 \qquad f(0{,}8) \approx -0{,}10` },
              { say: "Vemos un cambio de signo, así que c está entre 0,7 y 0,8." },
            ],
            result: { say: "Bolzano no da c, pero podemos encerrarlo: c ≈ 0,74." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "l2-bolzano-unica",
            question: "¿Puede haber más de una solución?",
            steps: [
              { say: "Derivamos f.", tex: String.raw`f'(x) = -\operatorname{sen} x - 1` },
              { say: "Vemos que es negativa en todo el intervalo: el seno es positivo y le restamos 1." },
            ],
            result: { say: "No: f siempre decrece, así que solo cruza el eje una vez." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-limites-conjugado",
    setId: "e2b-limites",
    index: 2,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "lmb2-conjugado-1a",
            question: "¿Por qué no es 0?",
            steps: [
              { say: "Comparamos: la raíz es un poco mayor que x, y esa diferencia no se hace pequeña." },
            ],
            result: { say: "Indeterminación." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lmb2-conjugado-2a",
            question: "¿Por qué el conjugado?",
            steps: [
              { say: "Usamos suma por diferencia para quitar la raíz de arriba." },
            ],
            result: { say: "4x arriba." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "lmb2-conjugado-3a",
            question: "¿Por qué 1 + 1?",
            steps: [
              { say: "Dividimos la raíz entre x: es la raíz de 1 + 4/x, que tiende a 1." },
            ],
            result: { say: "4/2 = 2." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-limites-uno-infinito",
    setId: "e2b-limites",
    index: 5,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "lmb2-uno-infinito-1a",
            question: "¿Por qué no es 1?",
            steps: [
              { say: "Comprobamos que la base se acerca a 1 pero el exponente crece sin parar." },
            ],
            result: { say: "Indeterminación." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lmb2-uno-infinito-2a",
            question: "¿De dónde sale la regla?",
            steps: [
              { say: "Recordamos que (1 + h) elevado a 1/h tiende a e cuando h tiende a 0; aquí h = 2x." },
            ],
            result: { say: "e elevado a 2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "lmb2-uno-infinito-3a",
            question: "¿Cuánto vale?",
            steps: [
              { say: "Calculamos e² con la calculadora." },
            ],
            result: { say: "Unos 7,39." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-limites-tres-trozos",
    setId: "e2b-limites",
    index: 8,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "lmb2-tres-trozos-1a",
            question: "¿Por qué empezar por 2?",
            steps: [
              { say: "Vemos que en 2 solo aparece b: la sacamos directamente." },
            ],
            result: { say: "b = 1." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lmb2-tres-trozos-2a",
            question: "¿Y los demás puntos?",
            steps: [
              { say: "Comprobamos que cada trozo es un polinomio, continuo en su intervalo." },
            ],
            result: { say: "Solo hay que mirar 1 y 2." },
          },
        ],
      },
    ],
  },
];
