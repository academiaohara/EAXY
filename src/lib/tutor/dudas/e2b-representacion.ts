import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º Bachillerato · Representación de funciones: dudas de alumno de cada ejercicio del cuaderno
 * `e2b-representacion` (`src/components/lesson/notebook/ejercicios/bach2/`). Una entrada por ejercicio,
 * con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2B_REPRESENTACION: ExerciseDoubts[] = [
  /* 0 · Dominio, cortes y signo de (x² − 4)/(x − 1). */
  {
    id: "e2b-representacion-dominio-signo",
    setId: "e2b-representacion",
    index: 0,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "r2-signo-para-que",
            question: "¿Para qué sirve todo esto antes de dibujar?",
            steps: [
              { say: "Sabemos con el dominio por dónde hay curva y por dónde no." },
              { say: "Marcamos con los cortes los puntos fijos por los que pasa." },
              { say: "Vemos con el signo si en cada tramo va por encima o por debajo del eje." },
            ],
            result: { say: "Son las primeras pistas del dibujo: dónde existe, por dónde pasa y en qué zonas está." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "r2-signo-r-menos-1",
            question: "¿Qué significa ℝ − {1}?",
            steps: [
              { say: "Leemos ℝ como todos los números reales." },
              { say: "Le quitamos el conjunto que solo tiene el 1.", tex: String.raw`\mathbb{R} - \{1\} = (-\infty,\ 1) \cup (1,\ +\infty)` },
            ],
            result: { say: "Son todos los reales menos el 1." },
          },
          {
            id: "r2-signo-no-quitar-2",
            question: "¿Por qué no quitamos también el 2, que anula el numerador?",
            steps: [
              { say: "Calculamos f(2): arriba 0 y abajo 1.", tex: String.raw`f(2) = \frac{0}{1} = 0` },
              { say: "Vemos que 0 entre un número es 0, una cuenta que sí se puede hacer." },
            ],
            result: { say: "Solo molesta el 0 del denominador; el del numerador da un corte con el eje." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "r2-signo-cortes-ox",
            question: "¿Por qué los cortes con OX salen del numerador?",
            steps: [
              { say: "Buscamos dónde f(x) = 0." },
              { say: "Usamos que una fracción vale 0 solo si su numerador vale 0.", tex: String.raw`x^2 - 4 = 0 \to x = \pm 2` },
            ],
            result: { say: "Los cortes con el eje horizontal son (−2, 0) y (2, 0)." },
          },
          {
            id: "r2-signo-f0",
            question: "¿Cómo sale f(0) = 4?",
            steps: [
              { say: "Sustituimos x = 0.", tex: String.raw`f(0) = \frac{0 - 4}{0 - 1} = \frac{-4}{-1} = 4` },
            ],
            result: { say: "Menos entre menos es más: corta al eje vertical en (0, 4)." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "r2-signo-tramos",
            question: "¿Por qué partimos en esos tramos?",
            steps: [
              { say: "Vemos que la función solo puede cambiar de signo donde vale 0 o donde no existe." },
              { say: "Marcamos esos puntos en la recta: −2, 1 y 2. Nos quedan cuatro tramos." },
            ],
            result: { say: "Entre dos de esos puntos el signo no cambia." },
          },
          {
            id: "r2-signo-probar",
            question: "¿Cómo sé el signo de cada tramo?",
            steps: [
              { say: "Probamos un valor de cada tramo.", tex: String.raw`f(-3) = \frac{5}{-4} < 0 \qquad f(0) = 4 > 0` },
              { say: "Seguimos con los otros dos.", tex: String.raw`f(1{,}5) = \frac{-1{,}75}{0{,}5} < 0 \qquad f(3) = \frac{5}{2} > 0` },
            ],
            result: { say: "Menos, más, menos, más." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "r2-signo-uso",
            question: "¿Cómo uso el signo al dibujar?",
            steps: [
              { say: "Sombreamos las zonas prohibidas: donde f es negativa, encima del eje no puede haber curva." },
              { say: "Dibujamos después la curva solo por las zonas permitidas." },
            ],
            result: { say: "El signo nos dice si la curva va por encima o por debajo del eje en cada tramo." },
          },
        ],
      },
    ],
  },

  /* 1 · Simetrías: x³ − x impar y x²/(x² + 1) par. */
  {
    id: "e2b-representacion-simetrias",
    setId: "e2b-representacion",
    index: 1,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "r2-sim-par-impar",
            question: "¿Qué es una función par y una impar?",
            steps: [
              { say: "Llamamos par a la que da lo mismo en x y en −x: su gráfica se refleja en el eje vertical.", tex: String.raw`f(-x) = f(x)` },
              { say: "Llamamos impar a la que da lo opuesto: su gráfica es simétrica respecto del origen.", tex: String.raw`f(-x) = -f(x)` },
            ],
            result: { say: "Par: espejo en el eje Y. Impar: giro de media vuelta alrededor del origen." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "r2-sim-calcular-f-menos-x",
            question: "¿Cómo se calcula f(−x)?",
            steps: [
              { say: "Cambiamos cada x por (−x), con paréntesis.", tex: String.raw`(-x)^3 - (-x)` },
              { say: "Vemos que un negativo al cubo sigue negativo, y menos por menos da más.", tex: String.raw`-x^3 + x` },
            ],
            result: { say: "f(−x) = −x³ + x." },
          },
          {
            id: "r2-sim-es-menos-f",
            question: "¿Por qué eso es −f(x)?",
            steps: [
              { say: "Calculamos −f(x) cambiando el signo de todo.", tex: String.raw`-(x^3 - x) = -x^3 + x` },
              { say: "Comparamos: es lo mismo. Lo probamos con un número.", tex: String.raw`f(2) = 6 \qquad f(-2) = -6` },
            ],
            result: { say: "f(−x) y −f(x) coinciden: f es impar." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "r2-sim-cuadrado",
            question: "¿Por qué al cambiar x por −x no cambia g?",
            steps: [
              { say: "Vemos que x solo aparece al cuadrado.", tex: String.raw`(-x)^2 = x^2` },
              { say: "Nos queda la misma expresión.", tex: String.raw`g(-x) = \frac{(-x)^2}{(-x)^2 + 1} = \frac{x^2}{x^2 + 1}` },
            ],
            result: { say: "Con potencias pares, el signo de x desaparece: g es par." },
          },
          {
            id: "r2-sim-para-que",
            question: "¿Para qué sirve saber que es par?",
            steps: [
              { say: "Estudiamos solo la mitad derecha, x positivo." },
              { say: "Reflejamos lo que nos sale en el eje vertical y ya tenemos la gráfica entera." },
            ],
            result: { say: "Con una simetría trabajamos la mitad." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "r2-sim-ninguna",
            question: "¿Puede no ser ni par ni impar?",
            steps: [
              { say: "Probamos con x² + x.", tex: String.raw`h(-x) = x^2 - x` },
              { say: "Comparamos con h(x) y con −h(x): no coincide con ninguna.", tex: String.raw`h(x) = x^2 + x \qquad -h(x) = -x^2 - x` },
            ],
            result: { say: "Sí: la mayoría de funciones no son ni pares ni impares." },
          },
        ],
      },
    ],
  },

  /* 2 · Asíntotas de (x² + 1)/(x − 1): x = 1 e y = x + 1. */
  {
    id: "e2b-representacion-asintotas",
    setId: "e2b-representacion",
    index: 2,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "r2-asin-tipos",
            question: "¿Qué tipos de asíntota hay que buscar?",
            steps: [
              { say: "Buscamos verticales donde la función se va a infinito cerca de un punto." },
              { say: "Buscamos horizontales u oblicuas en los extremos, cuando x se va a infinito." },
            ],
            result: { say: "Verticales, horizontales y oblicuas; horizontal y oblicua no se dan a la vez por el mismo lado." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "r2-asin-vertical",
            question: "¿Por qué importa que el numerador no se anule?",
            steps: [
              { say: "Sustituimos x = 1 arriba.", tex: String.raw`1^2 + 1 = 2` },
              { say: "Nos queda 2 entre algo que tiende a 0, que se va a infinito.", tex: String.raw`\lim_{x \to 1^+} f = +\infty \qquad \lim_{x \to 1^-} f = -\infty` },
              { say: "Vemos que, si arriba también diera 0, sería 0/0 y podría ser solo un hueco." },
            ],
            result: { say: "Número distinto de 0 entre 0: asíntota vertical x = 1." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "r2-asin-division",
            question: "¿Cómo se hace esa división?",
            steps: [
              { say: "Hacemos Ruffini con 1, 0 y 1 entre x − 1.", tex: String.raw`1 \qquad 0 + 1 = 1 \qquad 1 + 1 = 2` },
              { say: "Leemos el cociente, x + 1, y el resto, 2." },
              { say: "Lo comprobamos multiplicando.", tex: String.raw`(x - 1)(x + 1) + 2 = x^2 - 1 + 2 = x^2 + 1` },
            ],
            result: { say: "Cociente x + 1 y resto 2." },
          },
          {
            id: "r2-asin-un-grado",
            question: "¿Por qué un grado más quiere decir oblicua?",
            steps: [
              { say: "Calculamos el límite en el infinito: arriba manda x² y abajo x, así que tiende a infinito." },
              { say: "Vemos que no hay horizontal, pero el cociente de grado 1 crece como una recta." },
            ],
            result: { say: "Con un grado más arriba, la curva se parece de lejos a una recta inclinada." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "r2-asin-con-limites",
            question: "¿Cómo se calcula la oblicua con límites?",
            steps: [
              { say: "Calculamos la pendiente.", tex: String.raw`m = \lim_{x \to \infty} \frac{f(x)}{x} = \lim \frac{x^2 + 1}{x^2 - x} = 1` },
              { say: "Calculamos la ordenada en el origen.", tex: String.raw`n = \lim_{x \to \infty} \big(f(x) - x\big) = \lim \frac{x + 1}{x - 1} = 1` },
            ],
            result: { say: "Sale la misma recta que con la división.", tex: String.raw`y = x + 1` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "r2-asin-encima-debajo",
            question: "¿La curva va por encima o por debajo de la oblicua?",
            steps: [
              { say: "Restamos la curva menos la recta: nos queda el resto partido por el divisor.", tex: String.raw`f(x) - (x + 1) = \frac{2}{x - 1}` },
              { say: "Vemos que para x muy grande es positivo, y para x muy negativo, negativo." },
            ],
            result: { say: "Por la derecha va por encima de la oblicua y por la izquierda, por debajo." },
          },
        ],
      },
    ],
  },

  /* 3 · Polinómica x³ − 3x + 2: máx. (−1, 4), mín. (1, 0), P. I. (0, 2). */
  {
    id: "e2b-representacion-polinomica",
    setId: "e2b-representacion",
    index: 3,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "r2-pol-pasos",
            question: "¿Qué pasos se siguen para representar?",
            steps: [
              { say: "Buscamos primero los cortes con los ejes." },
              { say: "Con la primera derivada sacamos crecimiento, máximos y mínimos." },
              { say: "Con la segunda, la curvatura y los puntos de inflexión. Luego unimos todo." },
            ],
            result: { say: "Cortes, primera derivada, segunda derivada y dibujo." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "r2-pol-factorizar",
            question: "¿Cómo se factoriza?",
            steps: [
              { say: "Probamos x = 1.", tex: String.raw`1 - 3 + 2 = 0` },
              { say: "Hacemos Ruffini con 1, 0, −3, 2 y nos queda un cociente de grado 2.", tex: String.raw`x^2 + x - 2` },
              { say: "Factorizamos el cociente: raíces 1 y −2.", tex: String.raw`x^2 + x - 2 = (x - 1)(x + 2)` },
            ],
            result: { say: "El 1 sale dos veces: raíz doble.", tex: String.raw`(x - 1)^2 (x + 2)` },
          },
          {
            id: "r2-pol-raiz-doble",
            question: "¿Por qué en una raíz doble no atraviesa el eje?",
            steps: [
              { say: "Miramos el factor (x − 1)²: es un cuadrado, así que nunca es negativo." },
              { say: "Vemos que el signo cerca de 1 lo decide x + 2, que ahí es positivo: a los dos lados de 1, f es positiva." },
            ],
            result: { say: "Toca el eje en x = 1 y vuelve a subir, sin cruzarlo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "r2-pol-alturas",
            question: "¿Cómo salen (−1, 4) y (1, 0)?",
            steps: [
              { say: "Sustituimos x = −1 en f.", tex: String.raw`f(-1) = -1 + 3 + 2 = 4` },
              { say: "Sustituimos x = 1.", tex: String.raw`f(1) = 1 - 3 + 2 = 0` },
            ],
            result: { say: "Las alturas salen de la función original." },
          },
          {
            id: "r2-pol-cual-maximo",
            question: "¿Cómo sé cuál es máximo y cuál mínimo?",
            steps: [
              { say: "Usamos la segunda derivada.", tex: String.raw`f''(-1) = -6 < 0 \qquad f''(1) = 6 > 0` },
              { say: "Con f'' negativa tenemos un arco, máximo; con positiva, un valle, mínimo." },
            ],
            result: { say: "Máximo en (−1, 4) y mínimo en (1, 0)." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "r2-pol-inflexion",
            question: "¿Cómo sale el punto (0, 2)?",
            steps: [
              { say: "Igualamos f'' a 0 y nos sale x = 0. Sustituimos en f.", tex: String.raw`f(0) = 0 - 0 + 2 = 2` },
              { say: "Comprobamos que 6x cambia de signo en 0: sí es inflexión." },
            ],
            result: { say: "Punto de inflexión en (0, 2)." },
          },
          {
            id: "r2-pol-en-medio",
            question: "¿Es casualidad que la inflexión esté entre el máximo y el mínimo?",
            steps: [
              { say: "Calculamos el punto medio del máximo y el mínimo.", tex: String.raw`\left(\frac{-1 + 1}{2},\ \frac{4 + 0}{2}\right) = (0,\ 2)` },
            ],
            result: { say: "No: en las cúbicas, la inflexión es siempre el punto medio entre máximo y mínimo." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "r2-pol-extremos-grafica",
            question: "¿Qué pasa en los extremos de la gráfica?",
            steps: [
              { say: "Calculamos los límites: manda x³.", tex: String.raw`\lim_{x \to -\infty} f = -\infty \qquad \lim_{x \to +\infty} f = +\infty` },
            ],
            result: { say: "Viene de abajo por la izquierda y se va arriba por la derecha, sin asíntotas." },
          },
        ],
      },
    ],
  },

  /* 4 · Racional x/(x² + 1): asíntota y = 0, máx. (1, 1/2), mín. (−1, −1/2). */
  {
    id: "e2b-representacion-racional",
    setId: "e2b-representacion",
    index: 6,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "r2-rac-por-donde-empezar",
            question: "¿Por dónde empezamos con una racional?",
            steps: [
              { say: "Miramos el denominador: nos da el dominio y las posibles asíntotas verticales." },
              { say: "Miramos los grados: nos dicen qué pasa en el infinito." },
            ],
            result: { say: "En una racional, el denominador y los grados marcan casi todo." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "r2-rac-dominio",
            question: "¿Por qué existe para todos los reales?",
            steps: [
              { say: "Buscamos dónde se anula el denominador.", tex: String.raw`x^2 + 1 = 0 \to x^2 = -1` },
              { say: "Vemos que ningún cuadrado da −1: x² + 1 vale siempre 1 o más." },
            ],
            result: { say: "El denominador no se anula nunca: dominio ℝ y sin asíntotas verticales." },
          },
          {
            id: "r2-rac-impar",
            question: "¿Por qué es impar y pasa por el origen?",
            steps: [
              { say: "Calculamos f(−x).", tex: String.raw`f(-x) = \frac{-x}{x^2 + 1} = -f(x)` },
              { say: "Sustituimos x = 0.", tex: String.raw`f(0) = \frac{0}{1} = 0` },
            ],
            result: { say: "Es impar y pasa por (0, 0)." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "r2-rac-limite-0",
            question: "¿Por qué el límite es 0?",
            steps: [
              { say: "Comparamos grados: arriba 1 y abajo 2." },
              { say: "Lo probamos con x = 100.", tex: String.raw`\frac{100}{10\,001} \approx 0{,}01` },
            ],
            result: { say: "Con mayor grado abajo, el cociente se va a 0: asíntota y = 0." },
          },
          {
            id: "r2-rac-corta-asintota",
            question: "¿La curva corta a su asíntota?",
            steps: [
              { say: "Igualamos f(x) a 0.", tex: String.raw`\frac{x}{x^2 + 1} = 0 \to x = 0` },
            ],
            result: { say: "Sí, en el origen. Una horizontal se puede cortar; lo que importa es a qué se acerca lejos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "r2-rac-derivada",
            question: "¿Cómo sale esa derivada?",
            steps: [
              { say: "Aplicamos la regla del cociente.", tex: String.raw`\frac{1 \cdot (x^2 + 1) - x \cdot 2x}{(x^2 + 1)^2}` },
              { say: "Simplificamos el numerador.", tex: String.raw`x^2 + 1 - 2x^2 = 1 - x^2` },
            ],
            result: { say: "f'(x) = (1 − x²)/(x² + 1)²." },
          },
          {
            id: "r2-rac-solo-numerador",
            question: "¿Por qué solo igualamos el numerador a 0?",
            steps: [
              { say: "Vemos que el denominador es un cuadrado de algo positivo: nunca es 0." },
              { say: "Igualamos solo el numerador.", tex: String.raw`1 - x^2 = 0 \to x = \pm 1` },
            ],
            result: { say: "Una fracción es 0 cuando lo es su numerador." },
          },
          {
            id: "r2-rac-alturas",
            question: "¿Cómo salen 1/2 y −1/2?",
            steps: [
              { say: "Sustituimos x = 1.", tex: String.raw`f(1) = \frac{1}{1 + 1} = \frac{1}{2}` },
              { say: "Usamos que es impar para el otro.", tex: String.raw`f(-1) = -\frac{1}{2}` },
            ],
            result: { say: "Máximo (1, 1/2) y, por simetría, mínimo (−1, −1/2)." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "r2-rac-cual-maximo",
            question: "¿Cómo sé que (1, 1/2) es máximo?",
            steps: [
              { say: "Estudiamos el signo de 1 − x²: positivo entre −1 y 1, negativo fuera." },
              { say: "Vemos que en x = 1 pasa de crecer a decrecer: es un máximo." },
            ],
            result: { say: "Crece entre −1 y 1 y decrece fuera: máximo en 1, mínimo en −1." },
          },
        ],
      },
    ],
  },

  /* 5 · x · e^(−x): asíntota y = 0 por la derecha, máx. (1, 1/e), P. I. (2, 2/e²). */
  {
    id: "e2b-representacion-exponencial",
    setId: "e2b-representacion",
    index: 7,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "r2-exp-menos-x",
            question: "¿Qué significa e elevado a −x?",
            steps: [
              { say: "Usamos que un exponente negativo es el inverso.", tex: String.raw`e^{-x} = \frac{1}{e^x}` },
              { say: "Nos queda la función como un cociente.", tex: String.raw`x \cdot e^{-x} = \frac{x}{e^x}` },
            ],
            result: { say: "x por e elevado a −x es lo mismo que x entre e elevado a x." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "r2-exp-gana",
            question: "¿Por qué la exponencial crece más deprisa?",
            steps: [
              { say: "Probamos con x = 10.", tex: String.raw`\frac{10}{e^{10}} \approx \frac{10}{22\,026} \approx 0{,}00045` },
              { say: "Lo justificamos con L'Hôpital: infinito entre infinito.", tex: String.raw`\lim \frac{x}{e^x} = \lim \frac{1}{e^x} = 0` },
            ],
            result: { say: "Cualquier exponencial de base mayor que 1 acaba ganando a cualquier potencia." },
          },
          {
            id: "r2-exp-izquierda",
            question: "¿Y por la izquierda hay asíntota?",
            steps: [
              { say: "Tomamos x muy negativo: x es negativo y e elevado a −x se hace enorme." },
              { say: "Lo probamos con x = −3.", tex: String.raw`-3 \cdot e^{3} \approx -60{,}3` },
            ],
            result: { say: "No: por la izquierda baja a menos infinito; la asíntota y = 0 es solo por la derecha." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "r2-exp-derivar",
            question: "¿Cómo se deriva x por e elevado a −x?",
            steps: [
              { say: "Aplicamos la regla del producto. La derivada de e elevado a −x lleva un menos por la cadena.", tex: String.raw`(e^{-x})' = -e^{-x}` },
              { say: "Sustituimos.", tex: String.raw`1 \cdot e^{-x} + x \cdot (-e^{-x})` },
              { say: "Sacamos factor común.", tex: String.raw`e^{-x}(1 - x)` },
            ],
            result: { say: "f'(x) = e elevado a −x por (1 − x)." },
          },
          {
            id: "r2-exp-no-se-anula",
            question: "¿Por qué solo sale x = 1?",
            steps: [
              { say: "Vemos que e elevado a −x es siempre positivo: nunca vale 0." },
              { say: "Igualamos a 0 el otro factor.", tex: String.raw`1 - x = 0 \to x = 1` },
              { say: "Calculamos la altura.", tex: String.raw`f(1) = 1 \cdot e^{-1} = \frac{1}{e} \approx 0{,}37` },
            ],
            result: { say: "Antes de 1, f' es positiva, y después, negativa: máximo en (1, 1/e)." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "r2-exp-segunda",
            question: "¿Cómo sale la segunda derivada?",
            steps: [
              { say: "Derivamos e elevado a −x por (1 − x) con la regla del producto.", tex: String.raw`-e^{-x}(1 - x) + e^{-x} \cdot (-1)` },
              { say: "Sacamos factor común y simplificamos.", tex: String.raw`e^{-x}(-1 + x - 1) = e^{-x}(x - 2)` },
            ],
            result: { say: "f''(x) = e elevado a −x por (x − 2)." },
          },
          {
            id: "r2-exp-inflexion",
            question: "¿Cómo sale 2/e²?",
            steps: [
              { say: "Sustituimos x = 2 en la función original.", tex: String.raw`f(2) = 2e^{-2} = \frac{2}{e^2} \approx 0{,}27` },
              { say: "Comprobamos que x − 2 cambia de signo en 2: es inflexión." },
            ],
            result: { say: "Inflexión en (2, 2/e²): a partir de ahí la curva se dobla hacia arriba." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "r2-exp-cortes",
            question: "¿Dónde corta a los ejes?",
            steps: [
              { say: "Igualamos f a 0: e elevado a −x no se anula, así que x = 0." },
              { say: "Vemos el signo: negativa para x negativo y positiva para x positivo." },
            ],
            result: { say: "Solo corta en el origen; viene de abajo, sube al máximo y baja pegándose a y = 0." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-representacion-x-ln-x",
    setId: "e2b-representacion",
    index: 4,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rpr2-x-ln-x-1a",
            question: "¿Por qué solo positivos?",
            steps: [
              { say: "Recordamos que no hay logaritmo de 0 ni de negativos." },
            ],
            result: { say: "(0, +∞)." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rpr2-x-ln-x-2a",
            question: "¿Por qué ln x = −1?",
            steps: [
              { say: "Despejamos: ln x + 1 = 0, y x = e elevado a −1." },
            ],
            result: { say: "x = 1/e." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rpr2-x-ln-x-3a",
            question: "¿Cómo sé el signo?",
            steps: [
              { say: "Probamos x = 0,1: ln 0,1 + 1 es negativo; y con x = 1 sale 1, positivo." },
            ],
            result: { say: "Decrece y luego crece." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "rpr2-x-ln-x-4a",
            question: "¿Cómo sale −1/e?",
            steps: [
              { say: "Sustituimos: (1/e) · ln (1/e) = (1/e) · (−1)." },
            ],
            result: { say: "−1/e." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-representacion-inflexion",
    setId: "e2b-representacion",
    index: 5,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rpr2-inflexion-1a",
            question: "¿Por qué la segunda derivada?",
            steps: [
              { say: "Recordamos que su signo dice si la curva abre hacia arriba o hacia abajo." },
            ],
            result: { say: "12x² − 12." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rpr2-inflexion-2a",
            question: "¿Cómo sé el signo?",
            steps: [
              { say: "Probamos x = 0: −12, negativo; y x = 2: 36, positivo." },
            ],
            result: { say: "Cambia en ±1." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rpr2-inflexion-3a",
            question: "¿Cómo sale −5?",
            steps: [
              { say: "Sustituimos x = 1: 1 − 6." },
            ],
            result: { say: "Y por simetría, también en −1." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-representacion-asintotas-exp",
    setId: "e2b-representacion",
    index: 8,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rpr2-asintotas-exp-1a",
            question: "¿Por qué vertical?",
            steps: [
              { say: "Sustituimos x = 1: arriba e, abajo 0." },
            ],
            result: { say: "x = 1." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rpr2-asintotas-exp-2a",
            question: "¿Por qué 0?",
            steps: [
              { say: "Pensamos en e elevado a −100: casi cero, y abajo un número grande negativo." },
            ],
            result: { say: "y = 0 por la izquierda." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rpr2-asintotas-exp-3a",
            question: "¿Por qué no oblicua?",
            steps: [
              { say: "Comparamos: la exponencial gana a cualquier potencia, así que f(x)/x no tiende a un número." },
            ],
            result: { say: "Sin oblicua." },
          },
        ],
      },
    ],
  },
];
