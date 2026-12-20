import type { ExerciseDoubts } from "../doubts";

/**
 * 4.º ESO: dudas de alumno de cada ejercicio del cuaderno `e4e-ecuaciones`
 * (`src/components/lesson/notebook/ejercicios/eso4/EcuacionesEjercicios.tsx`). Una entrada por ejercicio, con `index`
 * desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E4E_ECUACIONES: ExerciseDoubts[] = [
  /* 0 · Con denominadores: (x + 1)/3 − (x − 2)/4 = 1 → x = 2. */
  {
    id: "e4e-ecuaciones-denominadores",
    setId: "e4e-ecuaciones",
    index: 0,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ec4a-den-por-que-12",
            question: "¿Por qué multiplicamos por 12?",
            steps: [
              { say: "Buscamos un número que se pueda dividir entre 3 y entre 4: el m.c.m.", tex: String.raw`\text{m.c.m.}(3,\ 4) = 12` },
              { say: "Al multiplicar por 12, vemos que cada denominador desaparece.", tex: String.raw`12 \cdot \frac{x + 1}{3} = 4\,(x + 1) \qquad 12 \cdot \frac{x - 2}{4} = 3\,(x - 2)` },
            ],
            result: { say: "Multiplicamos por el m.c.m. para quitar todos los denominadores de una vez." },
          },
          {
            id: "ec4a-den-el-1",
            question: "¿Por qué el 1 pasa a ser 12?",
            steps: [
              { say: "Multiplicamos por 12 los dos miembros enteros, también el de la derecha.", tex: String.raw`12 \cdot 1 = 12` },
              { say: "Si no lo hiciéramos, la balanza dejaría de estar equilibrada." },
            ],
            result: { say: "Todo término, tenga denominador o no, se multiplica por 12." },
          },
          {
            id: "ec4a-den-parentesis",
            question: "¿Por qué ponemos paréntesis en 4(x + 1)?",
            steps: [
              { say: "Recordamos que la raya de fracción agrupa todo el numerador.", tex: String.raw`\frac{x + 1}{3} = \frac{1}{3}\,(x + 1)` },
              { say: "El 4 multiplica a la x y también al 1, así que lo dejamos entre paréntesis." },
            ],
            result: { say: "El paréntesis recuerda que el 4 multiplica a todo el numerador." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ec4a-den-menos-6",
            question: "¿Por qué −3 · (−2) da +6?",
            steps: [
              { say: "Repartimos el −3 entre los dos términos del paréntesis.", tex: String.raw`-3\,(x - 2) = -3 \cdot x + (-3) \cdot (-2)` },
              { say: "Aplicamos la regla de los signos: menos por menos da más.", tex: String.raw`= -3x + 6` },
            ],
            result: { say: "El menos de delante cambia el signo de los dos términos: −3x y +6." },
          },
          {
            id: "ec4a-den-error-tipico",
            question: "¿Qué pasa si me olvido de cambiar el segundo signo?",
            steps: [
              { say: "Escribimos −6 en lugar de +6 y seguimos.", tex: String.raw`4x + 4 - 3x - 6 = 12 \to x = 14` },
              { say: "Comprobamos x = 14 en la ecuación original y no cuadra.", tex: String.raw`\frac{15}{3} - \frac{12}{4} = 5 - 3 = 2` },
            ],
            result: { say: "Sale una solución falsa: es el error más común en este tipo de ecuaciones." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ec4a-den-reducir",
            question: "¿De dónde sale x + 10?",
            steps: [
              { say: "Juntamos las x.", tex: String.raw`4x - 3x = x` },
              { say: "Juntamos los números.", tex: String.raw`4 + 6 = 10` },
            ],
            result: { say: "Reducimos términos semejantes.", tex: String.raw`x + 10 = 12` },
          },
          {
            id: "ec4a-den-pasar-restando",
            question: "¿Por qué el 10 pasa restando?",
            steps: [
              { say: "Restamos 10 a los dos miembros, para que la balanza siga equilibrada.", tex: String.raw`x + 10 - 10 = 12 - 10` },
              { say: "A la izquierda se anula y a la derecha nos queda 2.", tex: String.raw`x = 2` },
            ],
            result: { say: "«Pasar restando» es restar lo mismo a los dos lados." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ec4a-den-comprobar",
            question: "¿Cómo compruebo que x = 2?",
            steps: [
              { say: "Sustituimos en la ecuación original.", tex: String.raw`\frac{2 + 1}{3} - \frac{2 - 2}{4} = \frac{3}{3} - \frac{0}{4}` },
              { say: "Operamos.", tex: String.raw`1 - 0 = 1` },
            ],
            result: { say: "Da 1, como pide la ecuación: x = 2 es correcta." },
          },
        ],
      },
    ],
  },

  /* 1 · Segundo grado: 2x² − 3x − 2 = 0 → x = 2, x = −1/2. */
  {
    id: "e4e-ecuaciones-segundo-grado",
    setId: "e4e-ecuaciones",
    index: 1,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "ec4a-sg-abc",
            question: "¿Cuánto valen a, b y c?",
            steps: [
              { say: "Comparamos con la forma general.", tex: String.raw`ax^2 + bx + c = 0` },
              { say: "Leemos cada coeficiente con su signo.", tex: String.raw`a = 2 \qquad b = -3 \qquad c = -2` },
            ],
            result: { say: "a = 2, b = −3 y c = −2: los signos van incluidos." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "ec4a-sg-menos-3-cuadrado",
            question: "¿Por qué (−3)² da 9 y no −9?",
            steps: [{ say: "Multiplicamos −3 por sí mismo: menos por menos da más.", tex: String.raw`(-3)^2 = (-3) \cdot (-3) = 9` }],
            result: { say: "Un cuadrado nunca es negativo: (−3)² = 9." },
          },
          {
            id: "ec4a-sg-mas-16",
            question: "¿Por qué se suma 16 si en la fórmula hay un menos?",
            steps: [
              { say: "Calculamos el producto con todos sus signos.", tex: String.raw`-4 \cdot 2 \cdot (-2) = -8 \cdot (-2) = 16` },
              { say: "Como c es negativo, vemos que el menos de la fórmula se convierte en más." },
            ],
            result: { say: "Restar un número negativo es sumar: 9 + 16 = 25." },
          },
          {
            id: "ec4a-sg-discriminante",
            question: "¿Para qué sirve el discriminante?",
            steps: [
              { say: "Miramos su signo antes de seguir: nos dice cuántas soluciones hay." },
              { say: "Si es positivo, tenemos dos; si es cero, una; si es negativo, ninguna, porque no hay raíz cuadrada de un negativo." },
            ],
            result: { say: "Δ = 25 es positivo: habrá dos soluciones." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ec4a-sg-menos-b",
            question: "¿Por qué arriba pone 3 y no −3?",
            steps: [
              { say: "Usamos −b en la fórmula: el opuesto de b.", tex: String.raw`x = \frac{-b \pm \sqrt{\Delta}}{2a}` },
              { say: "Como b = −3, ponemos su opuesto, 3.", tex: String.raw`-(-3) = 3` },
            ],
            result: { say: "Arriba va −b, y −(−3) = 3." },
          },
          {
            id: "ec4a-sg-raiz-25",
            question: "¿De dónde sale el 5?",
            steps: [{ say: "Calculamos la raíz cuadrada del discriminante.", tex: String.raw`\sqrt{25} = 5` }],
            result: { say: "Es la raíz de Δ, que acompaña al ±." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ec4a-sg-mas-menos",
            question: "¿Qué significa el ±?",
            steps: [
              { say: "Hacemos dos cuentas: una sumando y otra restando.", tex: String.raw`\frac{3 + 5}{4} = 2 \qquad \frac{3 - 5}{4} = -\frac{2}{4}` },
              { say: "Simplificamos la fracción.", tex: String.raw`-\frac{2}{4} = -\frac{1}{2}` },
            ],
            result: { say: "El ± da las dos soluciones." },
          },
          {
            id: "ec4a-sg-parabola",
            question: "¿Qué tienen que ver las soluciones con la parábola?",
            steps: [
              { say: "Dibujamos y = 2x² − 3x − 2: es una parábola." },
              { say: "Buscamos los puntos donde y vale 0: son los cortes con el eje horizontal, en x = 2 y x = −1/2." },
            ],
            result: { say: "Las soluciones son las x donde la parábola corta el eje." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ec4a-sg-comprobar",
            question: "¿Cómo compruebo x = −1/2?",
            steps: [
              { say: "Sustituimos con cuidado: (−1/2)² = 1/4.", tex: String.raw`2 \cdot \frac{1}{4} - 3 \cdot \left(-\frac{1}{2}\right) - 2` },
              { say: "Operamos.", tex: String.raw`\frac{1}{2} + \frac{3}{2} - 2 = 2 - 2 = 0` },
            ],
            result: { say: "Da 0: x = −1/2 es solución." },
          },
        ],
      },
    ],
  },

  /* 2 · Producto igual a cero: (x − 3)(2x + 5) = 0 → x = 3, x = −5/2. */
  {
    id: "e4e-ecuaciones-producto-cero",
    setId: "e4e-ecuaciones",
    index: 4,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ec4a-pc-por-que",
            question: "¿Por qué si un producto es cero tiene que serlo un factor?",
            steps: [
              { say: "Pensamos en dos números que no son cero: su producto nunca da cero.", tex: String.raw`2 \cdot 3 = 6 \qquad (-1) \cdot 5 = -5` },
              { say: "Solo conseguimos cero si alguno de ellos es cero.", tex: String.raw`0 \cdot 7 = 0` },
            ],
            result: { say: "Un producto vale cero solo si alguno de sus factores vale cero." },
          },
          {
            id: "ec4a-pc-multiplicar",
            question: "¿No es mejor multiplicar los paréntesis primero?",
            steps: [
              { say: "Multiplicamos y vemos lo que sale: una ecuación de segundo grado.", tex: String.raw`2x^2 - x - 15 = 0` },
              { say: "Después nos tocaría usar la fórmula para volver a encontrar 3 y −5/2." },
            ],
            result: { say: "Se puede, pero es dar un rodeo: factorizada ya está resuelta casi del todo." },
          },
          {
            id: "ec4a-pc-solo-cero",
            question: "¿Y si fuera igual a 6 en vez de 0?",
            steps: [
              { say: "Vemos que el truco ya no sirve: un producto vale 6 de muchísimas formas (2 · 3, 1 · 6…)." },
              { say: "Nos tocaría multiplicar, pasar el 6 y resolver con la fórmula." },
            ],
            result: { say: "Solo funciona cuando el otro lado es 0." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ec4a-pc-primero",
            question: "¿Por qué x − 3 = 0 da x = 3?",
            steps: [{ say: "Sumamos 3 a los dos lados.", tex: String.raw`x - 3 + 3 = 0 + 3 \to x = 3` }],
            result: { say: "El 3 pasa sumando: x = 3." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ec4a-pc-segundo",
            question: "¿Cómo sale −5/2?",
            steps: [
              { say: "Restamos 5 a los dos lados.", tex: String.raw`2x = -5` },
              { say: "Dividimos entre 2.", tex: String.raw`x = -\frac{5}{2}` },
            ],
            result: { say: "Despejamos como en cualquier ecuación de primer grado.", tex: String.raw`x = -\frac{5}{2} = -2{,}5` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ec4a-pc-comprobar",
            question: "¿Cómo compruebo las dos soluciones?",
            steps: [
              { say: "Sustituimos x = 3: el primer factor se anula.", tex: String.raw`(3 - 3)(6 + 5) = 0 \cdot 11 = 0` },
              { say: "Sustituimos x = −5/2: se anula el segundo.", tex: String.raw`\left(-\frac{5}{2} - 3\right)(-5 + 5) = \left(-\frac{11}{2}\right) \cdot 0 = 0` },
            ],
            result: { say: "Con cada solución se anula un factor, y el producto da 0." },
          },
        ],
      },
    ],
  },

  /* 3 · Bicuadrada: x⁴ − 13x² + 36 = 0 → ±3, ±2. */
  {
    id: "e4e-ecuaciones-bicuadrada",
    setId: "e4e-ecuaciones",
    index: 5,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ec4a-bic-cambio",
            question: "¿Por qué x⁴ se convierte en t²?",
            steps: [
              { say: "Escribimos x⁴ como el cuadrado de x².", tex: String.raw`x^4 = (x^2)^2` },
              { say: "Llamamos t a x², y entonces x⁴ es t².", tex: String.raw`(x^2)^2 = t^2` },
            ],
            result: { say: "Como x⁴ = (x²)², al llamar t a x² queda t²." },
          },
          {
            id: "ec4a-bic-cuando",
            question: "¿Cuándo se puede hacer este cambio?",
            steps: [
              { say: "Miramos los exponentes: solo hay 4, 2 y el número suelto." },
              { say: "Si hubiera una x³ o una x sola, no las podemos escribir con t." },
            ],
            result: { say: "Solo cuando aparecen x⁴, x² y números: eso es una bicuadrada." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ec4a-bic-de-donde-5",
            question: "¿De dónde sale el 5?",
            steps: [
              { say: "Calculamos el discriminante de t² − 13t + 36.", tex: String.raw`\Delta = 169 - 4 \cdot 36 = 169 - 144 = 25` },
              { say: "Sacamos su raíz.", tex: String.raw`\sqrt{25} = 5` },
            ],
            result: { say: "Es la raíz del discriminante." },
          },
          {
            id: "ec4a-bic-9-4",
            question: "¿Cómo salen 9 y 4?",
            steps: [{ say: "Hacemos la cuenta con más y con menos.", tex: String.raw`\frac{13 + 5}{2} = 9 \qquad \frac{13 - 5}{2} = 4` }],
            result: { say: "Son los dos valores de t, todavía no de x." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ec4a-bic-dos-por-t",
            question: "¿Por qué cada t da dos soluciones?",
            steps: [
              { say: "Buscamos números cuyo cuadrado sea 9: el 3 y también el −3.", tex: String.raw`3^2 = 9 \qquad (-3)^2 = 9` },
              { say: "Hacemos lo mismo con 4: el 2 y el −2." },
            ],
            result: { say: "Cada t positiva tiene dos raíces cuadradas, una positiva y otra negativa." },
          },
          {
            id: "ec4a-bic-t-negativa",
            question: "¿Y si una t saliera negativa?",
            steps: [
              { say: "Nos quedaría x² igual a un número negativo, por ejemplo x² = −4." },
              { say: "Ningún número al cuadrado da negativo: esa t no nos da soluciones." },
            ],
            result: { say: "Una t negativa se descarta." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ec4a-bic-comprobar",
            question: "¿Cómo compruebo x = −3?",
            steps: [
              { say: "Sustituimos: (−3)⁴ = 81 y (−3)² = 9.", tex: String.raw`81 - 13 \cdot 9 + 36 = 81 - 117 + 36 = 0` },
            ],
            result: { say: "Da 0. Con exponentes pares, 3 y −3 dan lo mismo." },
          },
        ],
      },
    ],
  },

  /* 4 · Inecuación: 3x − 5 < x + 3 → x < 4. */
  {
    id: "e4e-ecuaciones-inecuacion",
    setId: "e4e-ecuaciones",
    index: 9,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "ec4a-ineq-diferencia",
            question: "¿En qué se diferencia de una ecuación?",
            steps: [
              { say: "Cambiamos el igual por un «menor que»: ya no buscamos un número, sino todos los que cumplen la desigualdad." },
              { say: "Por eso nos sale un intervalo, con infinitos números." },
            ],
            result: { say: "Una inecuación tiene como solución un conjunto de números, no uno solo." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "ec4a-ineq-pasar",
            question: "¿Se pasan los términos igual que en una ecuación?",
            steps: [
              { say: "Restamos x a los dos lados y sumamos 5 a los dos lados.", tex: String.raw`3x - x < 3 + 5` },
              { say: "Si sumamos o restamos lo mismo a los dos lados, el sentido de la desigualdad no cambia." },
            ],
            result: { say: "Sí: al sumar o restar se pasa igual que en una ecuación." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ec4a-ineq-negativo",
            question: "¿Qué pasaría si dividiéramos entre un número negativo?",
            steps: [
              { say: "Lo probamos con algo que sabemos cierto: 2 es menor que 8.", tex: String.raw`2 < 8` },
              { say: "Dividimos los dos entre −2.", tex: String.raw`-1 \ ? \ -4` },
              { say: "Vemos que −1 es mayor que −4: el sentido tiene que darse la vuelta.", tex: String.raw`-1 > -4` },
            ],
            result: { say: "Al multiplicar o dividir por un negativo, la desigualdad cambia de sentido." },
          },
          {
            id: "ec4a-ineq-dividir-2",
            question: "¿Cómo sale x < 4?",
            steps: [{ say: "Dividimos los dos lados entre 2.", tex: String.raw`\frac{2x}{2} < \frac{8}{2} \to x < 4` }],
            result: { say: "Como 2 es positivo, el «menor que» se mantiene." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ec4a-ineq-punto-hueco",
            question: "¿Por qué el punto del 4 va hueco?",
            steps: [
              { say: "Probamos x = 4 en la inecuación.", tex: String.raw`3 \cdot 4 - 5 = 7 \qquad 4 + 3 = 7` },
              { say: "Nos sale 7 < 7, que es falso: el 4 no es solución." },
            ],
            result: { say: "Punto hueco y paréntesis porque el 4 no entra; si fuera «menor o igual», iría relleno y con corchete." },
          },
          {
            id: "ec4a-ineq-infinito",
            question: "¿Qué significa −∞ en el intervalo?",
            steps: [
              { say: "Escribimos −∞ para decir que el intervalo no tiene final por la izquierda: sigue con −10, −100, −1000…" },
              { say: "Lo ponemos siempre con paréntesis, porque no es un número que se pueda alcanzar." },
            ],
            result: { say: "(−∞, 4) son todos los números menores que 4, sin límite por abajo." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ec4a-ineq-comprobar",
            question: "¿Cómo compruebo la solución?",
            steps: [
              { say: "Probamos un número de dentro, x = 0.", tex: String.raw`-5 < 3` },
              { say: "Probamos uno de fuera, x = 5: no tiene que cumplirse.", tex: String.raw`10 < 8 \ \text{es falso}` },
            ],
            result: { say: "Los de dentro cumplen y los de fuera no: el intervalo es correcto." },
          },
        ],
      },
    ],
  },

  /* 5 · Dos números consecutivos: x(x + 1) = 156 → 12 y 13, o −13 y −12. */
  {
    id: "e4e-ecuaciones-consecutivos",
    setId: "e4e-ecuaciones",
    index: 10,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ec4a-cons-x-mas-1",
            question: "¿Por qué el siguiente es x + 1?",
            steps: [
              { say: "Pensamos en ejemplos: después del 7 viene el 8, después del 20 el 21." },
              { say: "Sumamos 1 al primero, sea cual sea.", tex: String.raw`x \to x + 1` },
            ],
            result: { say: "Consecutivo significa «el siguiente»: uno más." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ec4a-cons-forma-general",
            question: "¿Cómo se llega a x² + x − 156 = 0?",
            steps: [
              { say: "Quitamos el paréntesis multiplicando la x por los dos términos.", tex: String.raw`x\,(x + 1) = x^2 + x` },
              { say: "Pasamos el 156 restando para dejar 0 a la derecha.", tex: String.raw`x^2 + x - 156 = 0` },
            ],
            result: { say: "Dejamos todo a un lado para poder usar la fórmula." },
          },
          {
            id: "ec4a-cons-delta",
            question: "¿De dónde sale 1 + 624?",
            steps: [
              { say: "Identificamos a = 1, b = 1 y c = −156." },
              { say: "Calculamos b² − 4ac.", tex: String.raw`1^2 - 4 \cdot 1 \cdot (-156) = 1 + 624 = 625` },
            ],
            result: { say: "Como c es negativo, el −4ac se vuelve suma." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ec4a-cons-raiz",
            question: "¿Cómo sé que la raíz de 625 es 25?",
            steps: [
              { say: "Buscamos un número que acabe en 5 y cuyo cuadrado esté cerca de 600." },
              { say: "Probamos 25.", tex: String.raw`25 \cdot 25 = 625` },
            ],
            result: { say: "25² = 625, así que √625 = 25." },
          },
          {
            id: "ec4a-cons-negativa",
            question: "¿Por qué vale también la solución negativa?",
            steps: [
              { say: "Calculamos el consecutivo de −13: es −12.", tex: String.raw`-13 + 1 = -12` },
              { say: "Multiplicamos: menos por menos da más.", tex: String.raw`(-13) \cdot (-12) = 156` },
            ],
            result: { say: "El enunciado habla de enteros, y −13 y −12 lo cumplen." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ec4a-cons-naturales",
            question: "¿Y si dijera «números naturales»?",
            steps: [
              { say: "Recordamos que los naturales son 0, 1, 2, 3…: no hay negativos." },
              { say: "Descartamos x = −13 y nos quedamos con 12 y 13.", tex: String.raw`12 \cdot 13 = 156` },
            ],
            result: { say: "Con naturales solo valdría la pareja 12 y 13." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-ecuaciones-cena",
    setId: "e4e-ecuaciones",
    index: 2,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ecu4-cena-1a",
            question: "¿Por qué 30?",
            steps: [
              { say: "Sumamos los 10 € de más a los 20 € que paga cada uno." },
            ],
            result: { say: "x − 3 amigos a 30 €." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ecu4-cena-2a",
            question: "¿Por qué igualamos?",
            steps: [
              { say: "Comparamos dos formas de calcular la misma cuenta: tienen que dar lo mismo." },
            ],
            result: { say: "20x = 30(x − 3)." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ecu4-cena-3a",
            question: "¿Cómo sale 9?",
            steps: [
              { say: "Pasamos 20x a la derecha: 0 = 10x − 90, y despejamos." },
            ],
            result: { say: "x = 9." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ecu4-cena-4a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Repartimos 180 entre 6 amigos: 30 €, que son 10 € más." },
            ],
            result: { say: "Cuadra." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-ecuaciones-hermanos",
    setId: "e4e-ecuaciones",
    index: 3,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ecu4-hermanos-1a",
            question: "¿Por qué x a Berta?",
            steps: [
              { say: "Elegimos a la mayor para que el otro salga restando y no con fracciones." },
            ],
            result: { say: "Jorge = x − 7." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ecu4-hermanos-2a",
            question: "¿De dónde sale 48?",
            steps: [
              { say: "Pasamos el −7 al otro lado sumando: 41 + 7." },
            ],
            result: { say: "2x = 48." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ecu4-hermanos-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Sumamos 24 + 17 = 41 y restamos 24 − 17 = 7." },
            ],
            result: { say: "Cumple las dos cosas." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-ecuaciones-aceite",
    setId: "e4e-ecuaciones",
    index: 6,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ecu4-aceite-1a",
            question: "¿Por qué pensar en un litro?",
            steps: [
              { say: "Tomamos un litro de mezcla porque el precio está dado por litro: así los porcentajes son litros." },
            ],
            result: { say: "0,7 L y 0,3 L." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ecu4-aceite-2a",
            question: "¿Por qué 3,5?",
            steps: [
              { say: "Multiplicamos 0,7 · 5 = 3,5: lo que cuesta el virgen de un litro de mezcla." },
            ],
            result: { say: "Faltan 0,75 € del otro." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ecu4-aceite-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos 3,5 + 0,3 · 2,5 = 3,5 + 0,75 = 4,25." },
            ],
            result: { say: "Coincide." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-ecuaciones-nota",
    setId: "e4e-ecuaciones",
    index: 7,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ecu4-nota-1a",
            question: "¿Por qué una inecuación?",
            steps: [
              { say: "Leemos «al menos un 6»: nos vale un 6 o cualquier nota mayor." },
            ],
            result: { say: "Usamos «mayor o igual»." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ecu4-nota-2a",
            question: "¿De dónde sale 1,5?",
            steps: [
              { say: "Calculamos lo que aporta la lectura: 0,3 · 5." },
            ],
            result: { say: "Quedan 4,5 puntos por conseguir." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ecu4-nota-3a",
            question: "¿Cuándo cambia el sentido?",
            steps: [
              { say: "Cambiamos el sentido solo si multiplicamos o dividimos por un negativo." },
            ],
            result: { say: "0,7 es positivo: se queda igual." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-ecuaciones-rectangulo",
    setId: "e4e-ecuaciones",
    index: 8,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ecu4-rectangulo-1a",
            question: "¿Por qué 13?",
            steps: [
              { say: "Dividimos el perímetro entre 2: base y altura suman 13." },
            ],
            result: { say: "y = 13 − x." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ecu4-rectangulo-2a",
            question: "¿Cómo queda x² − 13x + 40?",
            steps: [
              { say: "Quitamos el paréntesis: 13x − x² = 40." },
              { say: "Pasamos todo a la derecha para que x² quede positivo." },
            ],
            result: { say: "x² − 13x + 40 = 0." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ecu4-rectangulo-3a",
            question: "¿Por qué 169 − 160?",
            steps: [
              { say: "Calculamos b² − 4ac: 13² − 4 · 1 · 40." },
            ],
            result: { say: "La raíz de 9 es 3." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ecu4-rectangulo-4a",
            question: "¿Por qué dos soluciones si es un rectángulo?",
            steps: [
              { say: "Comprobamos: si x = 8, el otro lado es 5; si x = 5, es 8." },
            ],
            result: { say: "Es el mismo rectángulo." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-ecuaciones-triangulo",
    setId: "e4e-ecuaciones",
    index: 11,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ecu4-triangulo-1a",
            question: "¿Por qué 4h/5?",
            steps: [
              { say: "Calculamos cuatro quintos de la hipotenusa: multiplicamos h por 4/5." },
            ],
            result: { say: "Un cateto es 4h/5." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ecu4-triangulo-2a",
            question: "¿Cómo se simplifica?",
            steps: [
              { say: "Desarrollamos (h − 8)² = h² − 16h + 64 y restamos h² a los dos lados." },
              { say: "Multiplicamos por 25 y dividimos todo entre 16." },
            ],
            result: { say: "h² − 25h + 100 = 0." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ecu4-triangulo-3a",
            question: "¿Por qué 15?",
            steps: [
              { say: "Calculamos el discriminante: 625 − 400 = 225, cuya raíz es 15." },
            ],
            result: { say: "h = 20 o h = 5." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ecu4-triangulo-4a",
            question: "¿Por qué descartamos 5?",
            steps: [
              { say: "Sustituimos h = 5 en h − 8: −3, y un lado no puede ser negativo." },
            ],
            result: { say: "Solo vale h = 20." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-ecuaciones-trabajo",
    setId: "e4e-ecuaciones",
    index: 12,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ecu4-trabajo-1a",
            question: "¿Por qué 1/x?",
            steps: [
              { say: "Pensamos que si alguien tarda x horas, en una hora hace la x-ésima parte del trabajo." },
            ],
            result: { say: "Juntas suman lo de cada una." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ecu4-trabajo-2a",
            question: "¿Por qué ese denominador común?",
            steps: [
              { say: "Multiplicamos por todos los denominadores juntos: 6, x y x + 5." },
            ],
            result: { say: "Desaparecen las fracciones." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ecu4-trabajo-3a",
            question: "¿Cómo sale −7x − 30?",
            steps: [
              { say: "Quitamos paréntesis: 12x + 30 = x² + 5x." },
              { say: "Pasamos todo a la derecha: x² − 7x − 30 = 0." },
            ],
            result: { say: "Discriminante 49 + 120 = 169." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ecu4-trabajo-4a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Sumamos lo que hacen en una hora: 1/10 + 1/15 = 3/30 + 2/30 = 1/6." },
            ],
            result: { say: "Juntas, 6 horas." },
          },
        ],
      },
    ],
  },
];
