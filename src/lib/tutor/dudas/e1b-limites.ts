import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º Bachillerato · Límites: dudas de alumno de cada ejercicio del cuaderno
 * `e1b-limites` (`src/components/lesson/notebook/ejercicios/bach1/`). Una entrada por ejercicio,
 * con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1B_LIMITES: ExerciseDoubts[] = [
  /* 0 · Indeterminación 0/0: lím (x² − 4)/(x − 2) en x = 2 → 4. */
  {
    id: "e1b-limites-cero-entre-cero",
    setId: "e1b-limites",
    index: 0,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "limites-00-que-significa",
            question: "¿Qué significa el límite cuando x tiende a 2?",
            steps: [
              {
                say: "Nos preguntamos a qué valor se acerca f(x) cuando x se acerca a 2, sin llegar a valer 2.",
              },
              {
                say: "Probamos con un valor un poco mayor que 2.",
                tex: String.raw`x = 2{,}1 : \ \frac{4{,}41 - 4}{0{,}1} = 4{,}1`,
              },
              {
                say: "Probamos también con uno un poco menor.",
                tex: String.raw`x = 1{,}9 : \ \frac{3{,}61 - 4}{-0{,}1} = 3{,}9`,
              },
              { say: "Vemos que, cuanto más nos acercamos a 2, más se acerca el resultado a 4." },
            ],
            result: { say: "El límite es el valor al que se acerca f(x) cuando x se acerca al punto." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "limites-00-no-es-cero",
            question: "¿Por qué 0/0 no es 0, ni 1?",
            steps: [
              {
                say: "Miramos límites que también dan 0/0 al sustituir.",
                tex: String.raw`\lim_{x \to 0} \frac{x}{x} \qquad \lim_{x \to 0} \frac{2x}{x}`,
              },
              {
                say: "Simplificamos y vemos que dan resultados distintos.",
                tex: String.raw`\frac{x}{x} = 1 \qquad \frac{2x}{x} = 2`,
              },
              { say: "Concluimos que 0/0 no nos dice cuánto vale el límite: puede salir cualquier número." },
            ],
            result: { say: "0/0 es una indeterminación: hay que transformar la expresión para saber el límite." },
          },
          {
            id: "limites-00-no-existe",
            question: "Si sale 0/0, ¿el límite no existe?",
            steps: [
              { say: "Recordamos que la función no está definida en x = 2, pero sí muy cerca de 2." },
              { say: "Buscamos a qué se acercan esos valores cercanos, y eso sí puede ser un número." },
            ],
            result: { say: "No: 0/0 solo nos avisa de que tenemos que trabajar más antes de dar el límite." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "limites-00-factorizar",
            question: "¿Cómo se factoriza x² − 4?",
            steps: [
              { say: "Reconocemos una diferencia de cuadrados: x² menos 2².", tex: String.raw`x^2 - 4 = x^2 - 2^2` },
              { say: "Aplicamos la identidad notable: suma por diferencia.", tex: String.raw`a^2 - b^2 = (a - b)(a + b)` },
              { say: "Nos queda el factor (x − 2), el mismo que hay abajo.", tex: String.raw`x^2 - 4 = (x - 2)(x + 2)` },
            ],
            result: { say: "Factorizamos para que aparezca arriba el factor que anula el denominador." },
          },
          {
            id: "limites-00-tachar",
            question: "¿Por qué podemos tachar (x − 2) si vale 0?",
            steps: [
              { say: "Recordamos que en el límite x se acerca a 2, pero nunca vale 2." },
              {
                say: "Mientras x no sea 2, el factor x − 2 no es 0, y podemos simplificarlo como cualquier número.",
                tex: String.raw`\frac{(x - 2)(x + 2)}{x - 2} = x + 2 \qquad x \neq 2`,
              },
            ],
            result: { say: "Lo tachamos porque, cerca de 2, ese factor nunca es 0." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "limites-00-ahora-sustituir",
            question: "¿Por qué ahora sí podemos sustituir el 2?",
            steps: [
              { say: "Vemos que x + 2 es un polinomio: no tiene denominadores ni raíces que fallen." },
              {
                say: "En un polinomio, el límite coincide con el valor en el punto, así que sustituimos.",
                tex: String.raw`2 + 2 = 4`,
              },
            ],
            result: { say: "Después de simplificar ya no sale 0/0, y sustituir nos da el límite.", tex: String.raw`\lim_{x \to 2} (x + 2) = 4` },
          },
          {
            id: "limites-00-hueco",
            question: "¿Por qué la gráfica tiene un hueco en x = 2?",
            steps: [
              { say: "Comprobamos que la función original no se puede calcular en x = 2: sale 0/0." },
              { say: "Dibujamos la recta y = x + 2 en todos los puntos, menos en x = 2." },
              { say: "Marcamos (2, 4) con un círculo vacío: la recta llega hasta ahí, pero ese punto falta." },
            ],
            result: { say: "El límite existe y vale 4, aunque la función no tenga valor en x = 2." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "limites-00-otro-punto",
            question: "¿Y si el límite fuera en x = 3?",
            steps: [
              { say: "Sustituimos x = 3 directamente.", tex: String.raw`\frac{9 - 4}{3 - 2} = \frac{5}{1} = 5` },
              { say: "Vemos que no sale 0/0, así que no hace falta factorizar." },
            ],
            result: { say: "Solo hay que trabajar más cuando sustituir da una indeterminación.", tex: String.raw`\lim_{x \to 3} \frac{x^2 - 4}{x - 2} = 5` },
          },
        ],
      },
    ],
  },

  /* 1 · Límite en el infinito: (2x² − x)/(x² + 3) → 2. */
  {
    id: "e1b-limites-infinito",
    setId: "e1b-limites",
    index: 1,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "limites-inf-que-significa",
            question: "¿Qué quiere decir que x tiende a más infinito?",
            steps: [
              { say: "Damos a x valores cada vez más grandes, sin parar: 10, 100, 1000…" },
              { say: "Nos preguntamos a qué valor se acerca f(x) cuando x crece así." },
            ],
            result: { say: "Estudiamos cómo se comporta la función muy a la derecha de la gráfica." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "limites-inf-solo-mayor-grado",
            question: "¿Por qué solo cuentan los términos de mayor grado?",
            steps: [
              {
                say: "Probamos con x = 1000 y comparamos los términos del numerador.",
                tex: String.raw`2x^2 = 2\,000\,000 \qquad x = 1000`,
              },
              { say: "Vemos que restar 1000 a dos millones casi no cambia nada." },
              {
                say: "Lo hacemos con rigor: dividimos arriba y abajo entre x².",
                tex: String.raw`\frac{2x^2 - x}{x^2 + 3} = \frac{2 - \frac{1}{x}}{1 + \frac{3}{x^2}}`,
              },
              {
                say: "Cuando x crece, 1/x y 3/x² se hacen casi 0, y nos queda el cociente de los coeficientes.",
                tex: String.raw`\frac{2 - 0}{1 + 0} = 2`,
              },
            ],
            result: { say: "Los términos de menor grado se quedan pequeños frente al de mayor grado y no cuentan." },
          },
          {
            id: "limites-inf-grados-distintos",
            question: "¿Y si los grados fueran distintos?",
            steps: [
              {
                say: "Probamos con el numerador de mayor grado: arriba crece mucho más y el límite es infinito.",
                tex: String.raw`\lim_{x \to +\infty} \frac{x^3}{x^2 + 3} = +\infty`,
              },
              {
                say: "Probamos con el denominador de mayor grado: abajo crece más y el cociente se va a 0.",
                tex: String.raw`\lim_{x \to +\infty} \frac{x}{x^2 + 3} = 0`,
              },
            ],
            result: { say: "Grados iguales: cociente de coeficientes. Mayor arriba: infinito. Mayor abajo: 0." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "limites-inf-asintota",
            question: "¿Por qué el límite 2 da una asíntota y = 2?",
            steps: [
              { say: "Leemos el límite: cuando x crece mucho, la y se acerca a 2." },
              { say: "Dibujamos la recta horizontal y = 2: la curva se va pegando a ella hacia la derecha." },
              {
                say: "Lo comprobamos con x = 100.",
                tex: String.raw`\frac{20\,000 - 100}{10\,000 + 3} = \frac{19\,900}{10\,003} \approx 1{,}989`,
              },
            ],
            result: { say: "Un límite finito en el infinito es una asíntota horizontal.", tex: String.raw`y = 2` },
          },
          {
            id: "limites-inf-corta-asintota",
            question: "¿La curva puede cortar a la asíntota?",
            steps: [
              { say: "Igualamos la función a 2.", tex: String.raw`\frac{2x^2 - x}{x^2 + 3} = 2` },
              { say: "Pasamos el denominador multiplicando y simplificamos.", tex: String.raw`2x^2 - x = 2x^2 + 6 \to x = -6` },
            ],
            result: { say: "Sí: la corta en x = −6. Lo que dice la asíntota es a qué se acerca lejos, no que no la toque." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "limites-inf-menos-infinito",
            question: "¿Y cuando x tiende a menos infinito?",
            steps: [
              { say: "Dividimos otra vez entre x²: los términos 1/x y 3/x² también se van a 0 con x negativo." },
              { say: "Nos queda el mismo cociente.", tex: String.raw`\lim_{x \to -\infty} \frac{2x^2 - x}{x^2 + 3} = 2` },
            ],
            result: { say: "La asíntota y = 2 vale por los dos lados." },
          },
        ],
      },
    ],
  },

  /* 2 · Asíntota vertical: 1/(x − 1) en x = 1. */
  {
    id: "e1b-limites-asintota-vertical",
    setId: "e1b-limites",
    index: 2,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "limites-av-laterales",
            question: "¿Qué son los límites laterales?",
            steps: [
              {
                say: "Nos acercamos a 1 solo con valores menores, por la izquierda: lo escribimos con un menos arriba.",
                tex: String.raw`x \to 1^{-} : \ 0{,}9 \quad 0{,}99 \quad 0{,}999`,
              },
              {
                say: "Nos acercamos solo con valores mayores, por la derecha: lo escribimos con un más.",
                tex: String.raw`x \to 1^{+} : \ 1{,}1 \quad 1{,}01 \quad 1{,}001`,
              },
            ],
            result: { say: "Son los límites al acercarnos al punto por un solo lado." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "limites-av-izquierda",
            question: "¿Por qué por la izquierda sale menos infinito?",
            steps: [
              { say: "Calculamos con valores cada vez más cerca de 1 por la izquierda.", tex: String.raw`\frac{1}{0{,}9 - 1} = \frac{1}{-0{,}1} = -10` },
              { say: "Seguimos acercándonos.", tex: String.raw`\frac{1}{-0{,}01} = -100 \qquad \frac{1}{-0{,}001} = -1000` },
              { say: "Vemos que dividimos 1 entre un negativo cada vez más pequeño: el resultado baja sin límite." },
            ],
            result: { say: "Un número entre otro muy pequeño da un número enorme; el signo menos lo hace muy negativo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "limites-av-derecha",
            question: "¿Por qué por la derecha sale más infinito?",
            steps: [
              { say: "Calculamos con valores un poco mayores que 1: el denominador es positivo y pequeño.", tex: String.raw`\frac{1}{1{,}01 - 1} = \frac{1}{0{,}01} = 100` },
              { say: "Nos acercamos más y el resultado crece sin parar.", tex: String.raw`\frac{1}{0{,}001} = 1000` },
            ],
            result: { say: "Por la derecha el denominador es positivo, así que la función sube hacia más infinito." },
          },
          {
            id: "limites-av-no-existe",
            question: "Entonces, ¿cuánto vale el límite en x = 1?",
            steps: [
              { say: "Comparamos los dos límites laterales: uno es menos infinito y el otro más infinito." },
              { say: "Necesitamos que los dos laterales coincidan para que exista el límite, y aquí no coinciden." },
            ],
            result: { say: "El límite en x = 1 no existe: cada lado se va a un infinito distinto." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "limites-av-por-que-asintota",
            question: "¿Por qué x = 1 es una asíntota si los dos límites son distintos?",
            steps: [
              { say: "Recordamos la definición: hay asíntota vertical si algún límite lateral es infinito." },
              { say: "Vemos que aquí lo son los dos: la curva baja por un lado y sube por el otro, pegada a x = 1." },
            ],
            result: { say: "Basta con que un lateral sea infinito; no hace falta que coincidan." },
          },
          {
            id: "limites-av-como-buscarla",
            question: "¿Cómo encuentro las asíntotas verticales de otra función?",
            steps: [
              { say: "Buscamos los valores que anulan el denominador.", tex: String.raw`x - 1 = 0 \to x = 1` },
              { say: "Comprobamos que el numerador no se anula también ahí: si quedara 0/0, sería un hueco, no una asíntota." },
            ],
            result: { say: "Los candidatos son los ceros del denominador que no anulan el numerador." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "limites-av-horizontal",
            question: "¿Tiene también asíntota horizontal?",
            steps: [
              { say: "Calculamos el límite en el infinito: 1 entre un número enorme.", tex: String.raw`\lim_{x \to +\infty} \frac{1}{x - 1} = 0` },
              { say: "Nos sale 0 también hacia menos infinito." },
            ],
            result: { say: "Sí: el eje horizontal, y = 0, es asíntota horizontal.", tex: String.raw`y = 0` },
          },
        ],
      },
    ],
  },

  /* 3 · Continuidad de una función a trozos: x² si x ≤ 1, ax + 1 si x > 1 → a = 0. */
  {
    id: "e1b-limites-continuidad",
    setId: "e1b-limites",
    index: 3,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "limites-cont-que-es",
            question: "¿Qué significa que sea continua?",
            steps: [
              { say: "Lo imaginamos con el lápiz: la dibujamos sin levantarlo del papel, sin saltos ni huecos." },
              {
                say: "Lo escribimos con límites: los dos laterales y el valor en el punto tienen que coincidir.",
                tex: String.raw`\lim_{x \to 1^{-}} f = \lim_{x \to 1^{+}} f = f(1)`,
              },
            ],
            result: { say: "Continua en un punto es que la función llega a él por los dos lados a la misma altura." },
          },
          {
            id: "limites-cont-solo-x-1",
            question: "¿Por qué solo miramos x = 1?",
            steps: [
              { say: "Vemos que cada trozo es un polinomio, y los polinomios son continuos." },
              { say: "El único sitio donde puede haber salto es donde cambiamos de fórmula: x = 1." },
            ],
            result: { say: "Solo hay que estudiar el punto donde se juntan los trozos." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "limites-cont-f1-con-x2",
            question: "¿Por qué f(1) se calcula con x² y no con ax + 1?",
            steps: [
              { say: "Leemos las condiciones: el primer trozo es para x menor o igual que 1.", tex: String.raw`x \le 1` },
              { say: "Como el 1 entra en ese trozo, usamos x².", tex: String.raw`f(1) = 1^2 = 1` },
            ],
            result: { say: "El «igual» del primer trozo hace que el 1 se calcule con x²." },
          },
          {
            id: "limites-cont-izquierda",
            question: "¿Por qué el límite por la izquierda usa x²?",
            steps: [
              { say: "Nos acercamos a 1 por la izquierda: con valores como 0,9 o 0,99, menores que 1." },
              { say: "Esos valores están en el primer trozo, así que usamos x².", tex: String.raw`0{,}99^2 = 0{,}9801` },
            ],
            result: { say: "Por la izquierda usamos la fórmula de los x menores que 1.", tex: String.raw`\lim_{x \to 1^{-}} x^2 = 1` },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "limites-cont-a-mas-1",
            question: "¿Por qué el límite por la derecha es a + 1?",
            steps: [
              { say: "Nos acercamos por la derecha, con valores mayores que 1: usamos ax + 1." },
              { say: "Como ax + 1 es un polinomio, sustituimos x = 1.", tex: String.raw`a \cdot 1 + 1 = a + 1` },
            ],
            result: { say: "No sabemos a todavía, así que el límite nos queda en función de a." },
          },
          {
            id: "limites-cont-sustituir-trozo",
            question: "¿Podemos sustituir x = 1 si ese trozo es solo para x mayor que 1?",
            steps: [
              { say: "Recordamos que el límite no usa el valor en el punto, sino los valores de alrededor." },
              { say: "Miramos hacia dónde va ax + 1 al acercarnos a 1 por la derecha, y eso es lo que da al sustituir." },
            ],
            result: { say: "Sí: sustituir es solo una forma rápida de calcular a qué se acerca la recta." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "limites-cont-igualar",
            question: "¿Por qué igualamos los dos límites?",
            steps: [
              { say: "Queremos que los dos trozos lleguen a x = 1 a la misma altura, para que no haya salto." },
              { say: "La izquierda llega a 1 y la derecha a a + 1: los igualamos.", tex: String.raw`a + 1 = 1` },
              { say: "Despejamos.", tex: String.raw`a = 0` },
            ],
            result: { say: "Igualamos para que los trozos se junten sin escalón." },
          },
          {
            id: "limites-cont-otro-a",
            question: "¿Qué pasaría con a = 2?",
            steps: [
              { say: "Calculamos el límite por la derecha con a = 2.", tex: String.raw`2 \cdot 1 + 1 = 3` },
              { say: "Comparamos: por la izquierda llegamos a 1 y por la derecha a 3." },
              { say: "Vemos un salto de 2 unidades: no podemos dibujarla sin levantar el lápiz." },
            ],
            result: { say: "Con cualquier a distinto de 0 hay un salto y la función no es continua en x = 1." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "limites-cont-como-queda",
            question: "¿Cómo queda la función con a = 0?",
            steps: [
              { say: "Sustituimos a = 0 en el segundo trozo.", tex: String.raw`0 \cdot x + 1 = 1` },
              { say: "Nos queda la parábola hasta x = 1 y, después, la recta horizontal y = 1." },
            ],
            result: { say: "La parábola llega a (1, 1) y sigue en horizontal a esa misma altura." },
          },
        ],
      },
    ],
  },

  /* 4 · Infinito menos infinito: √(x² + x) − x → 1/2. */
  {
    id: "e1b-limites-conjugado",
    setId: "e1b-limites",
    index: 7,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "limites-conj-no-es-cero",
            question: "Infinito menos infinito, ¿no da 0?",
            steps: [
              { say: "Vemos que los dos términos crecen sin parar, pero no sabemos cuál crece más." },
              {
                say: "Probamos con x = 100.",
                tex: String.raw`\sqrt{10\,100} - 100 \approx 100{,}499 - 100 = 0{,}499`,
              },
              { say: "Nos sale casi medio, no 0: los dos infinitos casi se compensan, pero no del todo." },
            ],
            result: { say: "No: infinito menos infinito es una indeterminación y puede dar cualquier cosa." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "limites-conj-que-es",
            question: "¿Qué es el conjugado?",
            steps: [
              { say: "Tomamos la expresión con la raíz y le cambiamos el signo del medio.", tex: String.raw`\sqrt{x^2 + x} - x \ \to \ \sqrt{x^2 + x} + x` },
              {
                say: "Lo usamos porque, al multiplicarlos, nos sale una diferencia de cuadrados y la raíz desaparece.",
                tex: String.raw`(a - b)(a + b) = a^2 - b^2`,
              },
            ],
            result: { say: "El conjugado de a − b es a + b: sirve para quitar raíces." },
          },
          {
            id: "limites-conj-multiplicar-dividir",
            question: "¿Por qué podemos multiplicar y dividir por lo mismo?",
            steps: [
              { say: "Vemos que multiplicar y dividir por lo mismo es multiplicar por 1.", tex: String.raw`\frac{\sqrt{x^2 + x} + x}{\sqrt{x^2 + x} + x} = 1` },
              { say: "Multiplicar por 1 no cambia el valor: solo cambiamos la forma de escribirlo." },
            ],
            result: { say: "La expresión vale lo mismo; solo la ponemos de una forma más fácil de estudiar." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "limites-conj-numerador",
            question: "¿De dónde sale x² + x − x² arriba?",
            steps: [
              { say: "Aplicamos suma por diferencia con a la raíz y b la x.", tex: String.raw`a^2 - b^2` },
              { say: "Elevamos la raíz al cuadrado: se va la raíz.", tex: String.raw`\left(\sqrt{x^2 + x}\right)^2 = x^2 + x` },
              { say: "Le restamos x² y nos queda solo x.", tex: String.raw`x^2 + x - x^2 = x` },
            ],
            result: { say: "Arriba desaparecen la raíz y los x²: nos queda x." },
          },
          {
            id: "limites-conj-abajo-suma",
            question: "¿Por qué abajo ya no hay problema?",
            steps: [
              { say: "Miramos el denominador: ahora es una suma de dos cosas que crecen." },
              { say: "Sumamos dos infinitos y nos da infinito, sin indeterminación." },
              { say: "Nos queda infinito entre infinito, que se resuelve dividiendo entre la potencia mayor." },
            ],
            result: { say: "Hemos cambiado una resta de infinitos por un cociente, que sí sabemos tratar." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "limites-conj-raiz-como-x",
            question: "¿Por qué la raíz se comporta como x?",
            steps: [
              { say: "Dividimos la raíz entre x metiendo x² dentro de ella (x es positivo).", tex: String.raw`\frac{\sqrt{x^2 + x}}{x} = \sqrt{\frac{x^2 + x}{x^2}} = \sqrt{1 + \frac{1}{x}}` },
              { say: "Cuando x crece, 1/x se va a 0 y nos queda la raíz de 1.", tex: String.raw`\sqrt{1 + 0} = 1` },
            ],
            result: { say: "Para x muy grande, la raíz de x² + x es casi x." },
          },
          {
            id: "limites-conj-un-medio",
            question: "¿Cómo sale exactamente 1/2?",
            steps: [
              { say: "Dividimos arriba y abajo entre x.", tex: String.raw`\frac{x}{\sqrt{x^2 + x} + x} = \frac{1}{\sqrt{1 + \frac{1}{x}} + 1}` },
              { say: "Sustituimos el límite de cada parte: 1/x tiende a 0.", tex: String.raw`\frac{1}{\sqrt{1} + 1} = \frac{1}{2}` },
            ],
            result: { say: "Abajo nos quedan dos unos que suman 2: el límite es 1/2.", tex: String.raw`\frac{1}{2}` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "limites-conj-comprobar",
            question: "¿Cómo compruebo que da 1/2?",
            steps: [
              { say: "Probamos con un x muy grande, x = 10 000.", tex: String.raw`\sqrt{100\,010\,000} - 10\,000 \approx 0{,}49999` },
              { say: "Vemos que nos acercamos a 0,5 cuanto mayor es x." },
            ],
            result: { say: "Con valores grandes salen números cada vez más cerca de 0,5." },
          },
        ],
      },
    ],
  },

  /* 5 · Teorema de Bolzano: x³ + x − 1 = 0 en (0, 1). */
  {
    id: "e1b-limites-bolzano",
    setId: "e1b-limites",
    index: 8,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "limites-bolzano-que-dice",
            question: "¿Qué dice el teorema de Bolzano?",
            steps: [
              { say: "Tomamos una función continua en un intervalo [a, b]." },
              { say: "Si en un extremo nos da negativa y en el otro positiva, tiene que pasar por 0 en medio." },
              { say: "Lo vemos con el lápiz: para ir de abajo del eje a arriba sin levantarlo, cruzamos el eje." },
            ],
            result: { say: "Continua y con cambio de signo en los extremos: hay al menos una raíz dentro." },
          },
          {
            id: "limites-bolzano-no-resolver",
            question: "¿Por qué no resolvemos la ecuación directamente?",
            steps: [
              { say: "Probamos las raíces enteras posibles, los divisores de −1.", tex: String.raw`f(1) = 1 \qquad f(-1) = -3` },
              { say: "Vemos que ninguna sirve, y para una de grado 3 no tenemos fórmula sencilla." },
            ],
            result: { say: "No sabemos calcular la raíz exacta, pero Bolzano nos asegura que existe." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "limites-bolzano-continua",
            question: "¿Por qué hace falta que sea continua?",
            steps: [
              { say: "Buscamos una función que cambie de signo sin ser continua: 1/x.", tex: String.raw`\frac{1}{-1} = -1 \qquad \frac{1}{1} = 1` },
              { say: "Vemos que cambia de signo entre −1 y 1, pero nunca vale 0: salta en x = 0." },
            ],
            result: { say: "Sin continuidad la función puede saltar el eje sin cortarlo." },
          },
          {
            id: "limites-bolzano-polinomio",
            question: "¿Por qué un polinomio es continuo?",
            steps: [
              { say: "Vemos que solo sumamos, restamos y multiplicamos x: no hay denominadores ni raíces que fallen." },
              { say: "Nos queda una gráfica sin cortes, definida en todos los números reales." },
            ],
            result: { say: "Los polinomios son continuos en todo su dominio, que es toda la recta real." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "limites-bolzano-cuentas",
            question: "¿De dónde salen −1 y 1?",
            steps: [
              { say: "Sustituimos x = 0.", tex: String.raw`f(0) = 0^3 + 0 - 1 = -1` },
              { say: "Sustituimos x = 1.", tex: String.raw`f(1) = 1^3 + 1 - 1 = 1` },
            ],
            result: { say: "En un extremo sale negativo y en el otro positivo: hay cambio de signo." },
          },
          {
            id: "limites-bolzano-mismo-signo",
            question: "¿Y si los dos dieran el mismo signo?",
            steps: [
              { say: "Vemos que entonces Bolzano no nos dice nada: no podemos usarlo." },
              {
                say: "Pensamos en una parábola que baja y vuelve a subir: puede cortar al eje dos veces o ninguna.",
                tex: String.raw`x^2 - 1 : \ f(-2) = 3 \qquad f(2) = 3`,
                note: "Esa parábola corta en −1 y en 1, aunque en −2 y 2 tenga el mismo signo.",
              },
            ],
            result: { say: "Sin cambio de signo el teorema no asegura nada: puede haber raíces o no." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "limites-bolzano-donde",
            question: "¿Nos dice dónde está la raíz exactamente?",
            steps: [
              { say: "Vemos que no: solo nos dice que está entre 0 y 1." },
              { say: "Podemos acotarla más partiendo el intervalo por la mitad.", tex: String.raw`f(0{,}5) = 0{,}125 + 0{,}5 - 1 = -0{,}375` },
              { say: "Sale negativo, así que el cambio de signo está ahora entre 0,5 y 1. Partimos otra vez.", tex: String.raw`f(0{,}75) \approx 0{,}17` },
            ],
            result: { say: "Repitiendo el truco la encerramos entre 0,5 y 0,75, y así cuanto queramos." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "limites-bolzano-una-sola",
            question: "¿Puede haber más de una solución?",
            steps: [
              { say: "Vemos que x³ y x crecen siempre: si x aumenta, los dos aumentan." },
              { say: "Sumamos dos funciones crecientes y nos sale otra creciente, que solo puede cruzar el eje una vez." },
            ],
            result: { say: "No: la función siempre crece, así que la raíz entre 0 y 1 es la única." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-limites-raiz",
    setId: "e1b-limites",
    index: 4,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "lib1-raiz-1a",
            question: "¿Por qué 0/0?",
            steps: [
              { say: "Sustituimos x = 4: arriba 2 − 2 y abajo 4 − 4." },
            ],
            result: { say: "Hay que transformar." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lib1-raiz-2a",
            question: "¿Por qué el conjugado?",
            steps: [
              { say: "Usamos suma por diferencia: la raíz desaparece del numerador." },
            ],
            result: { say: "x − 4 arriba." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "lib1-raiz-3a",
            question: "¿Por qué ahora sí?",
            steps: [
              { say: "Tachamos x − 4, que era lo que daba cero abajo." },
            ],
            result: { say: "1/(2 + 2)." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-limites-oblicua",
    setId: "e1b-limites",
    index: 5,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "lib1-oblicua-1a",
            question: "¿Por qué vertical?",
            steps: [
              { say: "Sustituimos x = 1: arriba da 2 y abajo 0, así que la función se dispara." },
            ],
            result: { say: "x = 1." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lib1-oblicua-2a",
            question: "¿Por qué dividir?",
            steps: [
              { say: "Separamos la parte que crece como una recta de la que se hace pequeña." },
            ],
            result: { say: "Cociente x + 1, resto 2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "lib1-oblicua-3a",
            question: "¿Y horizontal?",
            steps: [
              { say: "Comprobamos que la función crece sin límite: no puede tener asíntota horizontal." },
            ],
            result: { say: "Solo la oblicua." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-limites-numero-e",
    setId: "e1b-limites",
    index: 6,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "lib1-numero-e-1a",
            question: "¿Por qué no es 1?",
            steps: [
              { say: "Comprobamos que la base nunca es exactamente 1 y el exponente crece: los dos efectos compiten." },
            ],
            result: { say: "Indeterminación." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lib1-numero-e-2a",
            question: "¿De dónde sale la fórmula?",
            steps: [
              { say: "Recordamos que (1 + 1/n) elevado a n tiende a e, y lo adaptamos." },
            ],
            result: { say: "e elevado a 2x · 3/x." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "lib1-numero-e-3a",
            question: "¿Cuánto vale?",
            steps: [
              { say: "Calculamos e elevado a 6 con la calculadora: unos 403." },
            ],
            result: { say: "e elevado a 6." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-limites-continua",
    setId: "e1b-limites",
    index: 9,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "lib1-continua-1a",
            question: "¿Por qué solo en 2?",
            steps: [
              { say: "Comprobamos que cada trozo es un polinomio, continuo; el único punto dudoso es la unión." },
            ],
            result: { say: "Límites laterales." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lib1-continua-2a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Sustituimos a = 5: por la izquierda 4 + 5 = 9 y por la derecha 10 − 1 = 9." },
            ],
            result: { say: "Se juntan." },
          },
        ],
      },
    ],
  },
];
