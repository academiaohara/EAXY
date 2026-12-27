import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º Bachillerato · Derivadas: dudas de alumno de cada ejercicio del cuaderno
 * `e1b-derivadas` (`src/components/lesson/notebook/ejercicios/bach1/`). Una entrada por ejercicio,
 * con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1B_DERIVADAS: ExerciseDoubts[] = [
  /* 0 · Tasa de variación media de x² en [1, 3] → 4. */
  {
    id: "e1b-derivadas-tvm",
    setId: "e1b-derivadas",
    index: 0,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "derivadas-tvm-que-mide",
            question: "¿Qué mide la tasa de variación media?",
            steps: [
              { say: "Miramos cuánto cambia la función entre dos puntos y lo repartimos entre lo que avanza x." },
              {
                say: "Lo comparamos con la velocidad media: kilómetros recorridos entre horas empleadas.",
                tex: String.raw`\frac{120 \text{ km}}{2 \text{ h}} = 60 \text{ km/h}`,
              },
            ],
            result: { say: "La TVM dice cuánto cambia f, de media, por cada unidad que avanza x." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "derivadas-tvm-por-que-dividir",
            question: "¿Por qué se divide entre 3 − 1?",
            steps: [
              { say: "Calculamos lo que avanza x en el intervalo: de 1 a 3 son 2 unidades.", tex: String.raw`3 - 1 = 2` },
              { say: "Repartimos el cambio de f entre esas 2 unidades para tener el cambio por unidad." },
            ],
            result: { say: "Dividimos entre la longitud del intervalo para obtener un cambio medio." },
          },
          {
            id: "derivadas-tvm-orden-resta",
            question: "¿Importa el orden de las restas?",
            steps: [
              { say: "Hacemos las dos restas al revés.", tex: String.raw`\frac{f(1) - f(3)}{1 - 3} = \frac{1 - 9}{-2} = 4` },
              { say: "Nos sale lo mismo, porque cambian de signo arriba y abajo a la vez." },
              { say: "Lo que no podemos hacer es mezclar: si arriba empezamos por el 3, abajo también." },
            ],
            result: { say: "Da igual el orden, siempre que sea el mismo arriba y abajo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "derivadas-tvm-9-y-1",
            question: "¿De dónde salen el 9 y el 1?",
            steps: [
              { say: "Sustituimos en f(x) = x² los extremos del intervalo.", tex: String.raw`f(3) = 3^2 = 9 \qquad f(1) = 1^2 = 1` },
              { say: "Restamos y dividimos.", tex: String.raw`\frac{9 - 1}{2} = \frac{8}{2} = 4` },
            ],
            result: { say: "Son los valores de la función en los extremos del intervalo." },
          },
          {
            id: "derivadas-tvm-secante",
            question: "¿Por qué es la pendiente de la recta secante?",
            steps: [
              { say: "Marcamos los puntos de la curva en los extremos.", tex: String.raw`(1,\ 1) \qquad (3,\ 9)` },
              { say: "Calculamos la pendiente de la recta que los une: lo que sube entre lo que avanza.", tex: String.raw`m = \frac{9 - 1}{3 - 1} = 4` },
              { say: "Vemos que es la misma cuenta que la TVM.", tex: String.raw`y = 4x - 3` },
            ],
            result: { say: "La TVM es la pendiente de la recta que pasa por los dos puntos de la curva." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "derivadas-tvm-y-derivada",
            question: "¿Qué tiene que ver con la derivada?",
            steps: [
              { say: "Encogemos el intervalo: tomamos de 1 a 1,1.", tex: String.raw`\frac{1{,}21 - 1}{0{,}1} = 2{,}1` },
              { say: "Lo encogemos aún más: de 1 a 1,01.", tex: String.raw`\frac{1{,}0201 - 1}{0{,}01} = 2{,}01` },
              { say: "Vemos que se acerca a 2: es la pendiente de la tangente en x = 1.", tex: String.raw`f'(1) = 2` },
            ],
            result: { say: "La derivada es la TVM en un intervalo cada vez más pequeño: el límite de las secantes." },
          },
        ],
      },
    ],
  },

  /* 1 · Reglas de derivación: 3x⁴ − 2x² + 5x → 12x³ − 4x + 5. */
  {
    id: "e1b-derivadas-reglas",
    setId: "e1b-derivadas",
    index: 1,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "derivadas-reglas-que-es-derivar",
            question: "¿Qué es lo que calculamos al derivar?",
            steps: [
              { say: "Buscamos una nueva función, f', que en cada x nos da la pendiente de la tangente a f." },
              { say: "Usamos reglas para no tener que calcular un límite cada vez." },
            ],
            result: { say: "Derivar es obtener la función pendiente: dice lo rápido que cambia f en cada punto." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "derivadas-reglas-por-que-potencia",
            question: "¿Por qué baja el exponente y se resta uno?",
            steps: [
              { say: "Lo comprobamos con x²: calculamos la TVM entre x y x + h.", tex: String.raw`\frac{(x + h)^2 - x^2}{h} = \frac{2xh + h^2}{h}` },
              { say: "Simplificamos la h.", tex: String.raw`= 2x + h` },
              { say: "Hacemos h cada vez más pequeño y nos queda 2x: el 2 ha bajado y el exponente es 1.", tex: String.raw`(x^2)' = 2x` },
            ],
            result: { say: "Sale de calcular el límite de la TVM; la regla resume el resultado.", tex: String.raw`(x^n)' = n\,x^{n-1}` },
          },
          {
            id: "derivadas-reglas-numero-solo",
            question: "¿Y si hubiera un número suelto, sin x?",
            steps: [
              { say: "Dibujamos y = 7: es una recta horizontal." },
              { say: "Vemos que su pendiente es 0, así que su derivada es 0.", tex: String.raw`(7)' = 0` },
            ],
            result: { say: "La derivada de una constante es 0: un número suelto desaparece al derivar." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "derivadas-reglas-12",
            question: "¿De dónde sale el 12x³?",
            steps: [
              { say: "Dejamos el 3 que multiplica y derivamos x⁴.", tex: String.raw`(x^4)' = 4x^3` },
              { say: "Multiplicamos por el 3.", tex: String.raw`3 \cdot 4x^3 = 12x^3` },
              {
                say: "Lo podemos hacer porque un número que multiplica sale fuera al derivar.",
                tex: String.raw`(k \cdot f)' = k \cdot f'`,
              },
            ],
            result: { say: "El exponente 4 baja y se multiplica por el 3.", tex: String.raw`(3x^4)' = 12x^3` },
          },
          {
            id: "derivadas-reglas-menos-4x",
            question: "¿Por qué −2x² da −4x?",
            steps: [
              { say: "Derivamos x²: baja el 2.", tex: String.raw`(x^2)' = 2x` },
              { say: "Multiplicamos por el −2, con su signo.", tex: String.raw`-2 \cdot 2x = -4x` },
            ],
            result: { say: "El signo menos se queda: −2 por 2x da −4x." },
          },
          {
            id: "derivadas-reglas-5x",
            question: "¿Por qué la derivada de 5x es 5?",
            steps: [
              { say: "Escribimos x como x elevado a 1 y aplicamos la regla.", tex: String.raw`(x^1)' = 1 \cdot x^0 = 1` },
              { say: "Multiplicamos por el 5.", tex: String.raw`(5x)' = 5 \cdot 1 = 5` },
              { say: "Lo vemos también en la gráfica: y = 5x es una recta de pendiente 5." },
            ],
            result: { say: "La derivada de una recta es su pendiente.", tex: String.raw`(5x)' = 5` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "derivadas-reglas-para-que",
            question: "¿Para qué me sirve f'(x)?",
            steps: [
              { say: "Sustituimos un valor, por ejemplo x = 1.", tex: String.raw`f'(1) = 12 - 4 + 5 = 13` },
              { say: "Leemos el resultado: en x = 1 la tangente a la curva tiene pendiente 13." },
            ],
            result: { say: "Con f' sabemos la pendiente de la curva en cualquier punto, sustituyendo." },
          },
        ],
      },
    ],
  },

  /* 2 · Producto y cociente: x² eˣ y ln x / x. */
  {
    id: "e1b-derivadas-producto-cociente",
    setId: "e1b-derivadas",
    index: 3,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "derivadas-prod-no-por-separado",
            question: "¿Por qué no derivamos cada factor por separado y los multiplicamos?",
            steps: [
              { say: "Probamos con x · x, que es x².", tex: String.raw`(x \cdot x)' = (x^2)' = 2x` },
              { say: "Derivamos cada factor y multiplicamos: nos sale otra cosa.", tex: String.raw`1 \cdot 1 = 1 \neq 2x` },
            ],
            result: { say: "La derivada de un producto no es el producto de las derivadas: hace falta su regla." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "derivadas-prod-ex",
            question: "¿Cuál es la derivada de e elevado a x?",
            steps: [
              { say: "Recordamos que la exponencial de base e es especial: su derivada es ella misma.", tex: String.raw`(e^x)' = e^x` },
              { say: "Lo vemos en la gráfica: en cada punto, la pendiente coincide con la altura.", note: "Por eso se elige el número e ≈ 2,718 como base." },
            ],
            result: { say: "La derivada de e elevado a x es e elevado a x." },
          },
          {
            id: "derivadas-prod-regla",
            question: "¿Cómo se aplica la regla del producto aquí?",
            steps: [
              { say: "Llamamos u al primer factor y v al segundo, y derivamos cada uno.", tex: String.raw`u = x^2 \to u' = 2x \qquad v = e^x \to v' = e^x` },
              { say: "Aplicamos la regla.", tex: String.raw`(u \cdot v)' = u' \cdot v + u \cdot v'` },
              { say: "Sustituimos.", tex: String.raw`2x\,e^x + x^2 e^x` },
            ],
            result: { say: "Derivada del primero por el segundo, más el primero por la derivada del segundo." },
          },
          {
            id: "derivadas-prod-factor-comun",
            question: "¿Cómo se saca factor común x por e elevado a x?",
            steps: [
              { say: "Buscamos lo que se repite en los dos sumandos: una x y un e elevado a x.", tex: String.raw`2x\,e^x + x \cdot x\,e^x` },
              { say: "Lo sacamos fuera y dejamos dentro lo que sobra de cada uno.", tex: String.raw`x\,e^x\,(2 + x)` },
            ],
            result: { say: "Sacamos factor común para dejarla más compacta.", tex: String.raw`x\,e^x (x + 2)` },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "derivadas-coc-regla",
            question: "¿Cuál es exactamente la regla del cociente?",
            steps: [
              { say: "Escribimos la regla: el orden importa por culpa del signo menos.", tex: String.raw`\left(\frac{u}{v}\right)' = \frac{u' \cdot v - u \cdot v'}{v^2}` },
              {
                say: "Identificamos cada parte en nuestro cociente.",
                tex: String.raw`u = \ln x \to u' = \frac{1}{x} \qquad v = x \to v' = 1`,
              },
              { say: "Sustituimos, con el denominador al cuadrado abajo.", tex: String.raw`\frac{\frac{1}{x} \cdot x - \ln x \cdot 1}{x^2}` },
            ],
            result: { say: "Es como la del producto, pero con resta, empezando por la derivada de arriba, y todo entre v²." },
          },
          {
            id: "derivadas-coc-ln",
            question: "¿Por qué la derivada de ln x es 1/x?",
            steps: [
              { say: "Recordamos que ln x es la inversa de e elevado a x, y es una derivada que memorizamos.", tex: String.raw`(\ln x)' = \frac{1}{x}` },
              {
                say: "Comprobamos que tiene sentido: la curva de ln x sube cada vez más despacio, y 1/x es cada vez más pequeño.",
                tex: String.raw`x = 1 : \ 1 \qquad x = 10 : \ 0{,}1`,
              },
            ],
            result: { say: "Es una derivada básica de la tabla: la pendiente de ln x en cada punto vale 1/x." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "derivadas-coc-simplificar",
            question: "¿Cómo se simplifica 1/x por x?",
            steps: [
              { say: "Multiplicamos: la x de arriba se va con la de abajo.", tex: String.raw`\frac{1}{x} \cdot x = \frac{x}{x} = 1` },
              { say: "Y ln x por 1 es ln x. Nos queda el numerador limpio.", tex: String.raw`1 - \ln x` },
            ],
            result: { say: "El numerador queda 1 − ln x y el denominador, x².", tex: String.raw`\frac{1 - \ln x}{x^2}` },
          },
          {
            id: "derivadas-coc-cuando-cero",
            question: "¿Dónde se anula esta derivada?",
            steps: [
              { say: "Igualamos el numerador a 0, porque abajo x² no se anula en el dominio.", tex: String.raw`1 - \ln x = 0` },
              { say: "Despejamos: ln x = 1, así que x es el número e.", tex: String.raw`\ln x = 1 \to x = e` },
            ],
            result: { say: "En x = e la tangente es horizontal: ahí ln x / x tiene su máximo." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "derivadas-coc-como-producto",
            question: "¿Podría hacer la segunda como un producto?",
            steps: [
              { say: "Escribimos el cociente como producto, con x elevado a −1.", tex: String.raw`\frac{\ln x}{x} = \ln x \cdot x^{-1}` },
              { say: "Aplicamos la regla del producto.", tex: String.raw`\frac{1}{x} \cdot \frac{1}{x} + \ln x \cdot \left(-\frac{1}{x^2}\right)` },
              { say: "Juntamos en una fracción y nos sale lo mismo.", tex: String.raw`\frac{1 - \ln x}{x^2}` },
            ],
            result: { say: "Sí: por los dos caminos sale el mismo resultado." },
          },
        ],
      },
    ],
  },

  /* 3 · Recta tangente a y = x² − 3x en x = 1 → y = −x − 1. */
  {
    id: "e1b-derivadas-tangente",
    setId: "e1b-derivadas",
    index: 4,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "derivadas-tang-que-es",
            question: "¿Qué es la recta tangente?",
            steps: [
              { say: "Buscamos la recta que toca a la curva en un punto y va en su misma dirección." },
              { say: "Necesitamos dos datos para escribirla: un punto y la pendiente." },
            ],
            result: { say: "Es la recta que mejor se parece a la curva cerca de ese punto." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "derivadas-tang-por-que-f1",
            question: "¿Por qué calculamos f(1)?",
            steps: [
              { say: "Sabemos la x del punto, x = 1, pero nos falta su altura." },
              { say: "Sustituimos en la función.", tex: String.raw`f(1) = 1^2 - 3 \cdot 1 = -2` },
            ],
            result: { say: "f(1) es la altura del punto de tangencia.", tex: String.raw`(1,\ -2)` },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "derivadas-tang-pendiente",
            question: "¿Por qué la pendiente es la derivada?",
            steps: [
              { say: "Recordamos que la derivada en un punto es, por definición, la pendiente de la tangente ahí." },
              { say: "Así que calculamos f' y sustituimos x = 1." },
            ],
            result: { say: "La derivada en x = 1 es justo la pendiente que buscamos." },
          },
          {
            id: "derivadas-tang-f-prima-1",
            question: "¿Cómo sale f'(1) = −1?",
            steps: [
              { say: "Derivamos término a término.", tex: String.raw`(x^2)' = 2x \qquad (-3x)' = -3` },
              { say: "Sustituimos x = 1.", tex: String.raw`f'(1) = 2 \cdot 1 - 3 = -1` },
            ],
            result: { say: "La tangente baja: tiene pendiente −1." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "derivadas-tang-punto-pendiente",
            question: "¿Qué es la forma punto-pendiente?",
            steps: [
              { say: "Escribimos la recta que pasa por un punto con una pendiente dada.", tex: String.raw`y - y_0 = m\,(x - x_0)` },
              { say: "Sustituimos el punto (1, −2) y la pendiente −1.", tex: String.raw`y - (-2) = -1\,(x - 1)` },
            ],
            result: { say: "Con un punto y una pendiente escribimos la recta directamente." },
          },
          {
            id: "derivadas-tang-y-mas-2",
            question: "¿Por qué pone y + 2?",
            steps: [
              { say: "Restamos la altura del punto, que es −2.", tex: String.raw`y - (-2)` },
              { say: "Aplicamos que menos por menos es más.", tex: String.raw`y - (-2) = y + 2` },
            ],
            result: { say: "Restar −2 es sumar 2: por eso aparece y + 2." },
          },
          {
            id: "derivadas-tang-despejar",
            question: "¿Cómo se llega a y = −x − 1?",
            steps: [
              { say: "Quitamos el paréntesis.", tex: String.raw`y + 2 = -x + 1` },
              { say: "Pasamos el 2 restando.", tex: String.raw`y = -x + 1 - 2 = -x - 1` },
            ],
            result: { say: "Despejamos y para tener la recta en forma explícita.", tex: String.raw`y = -x - 1` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "derivadas-tang-comprobar",
            question: "¿Cómo compruebo que es tangente?",
            steps: [
              { say: "Comprobamos que pasa por el punto.", tex: String.raw`x = 1 : \ y = -1 - 1 = -2` },
              { say: "Cortamos recta y parábola: igualamos.", tex: String.raw`x^2 - 3x = -x - 1 \to x^2 - 2x + 1 = 0` },
              { say: "Nos sale una raíz doble: la recta toca a la parábola en un solo punto.", tex: String.raw`(x - 1)^2 = 0 \to x = 1` },
            ],
            result: { say: "Pasa por (1, −2) y solo toca a la parábola ahí: es la tangente." },
          },
        ],
      },
    ],
  },

  /* 4 · Crecimiento y extremos de x³ − 3x². */
  {
    id: "e1b-derivadas-extremos",
    setId: "e1b-derivadas",
    index: 8,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "derivadas-ext-que-piden",
            question: "¿Qué hay que dar al estudiar el crecimiento y los extremos?",
            steps: [
              { say: "Damos los intervalos de x en los que la función sube y en los que baja." },
              { say: "Damos también los puntos donde pasa de subir a bajar o al revés: máximos y mínimos." },
            ],
            result: { say: "Nos piden dónde crece, dónde decrece y los puntos de máximo y de mínimo." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "derivadas-ext-derivar",
            question: "¿Cómo sale 3x² − 6x?",
            steps: [
              { say: "Derivamos cada término con la regla de la potencia.", tex: String.raw`(x^3)' = 3x^2 \qquad (-3x^2)' = -6x` },
            ],
            result: { say: "Derivamos término a término.", tex: String.raw`f'(x) = 3x^2 - 6x` },
          },
          {
            id: "derivadas-ext-factorizar",
            question: "¿Para qué factorizamos la derivada?",
            steps: [
              { say: "Sacamos factor común 3x.", tex: String.raw`3x^2 - 6x = 3x\,(x - 2)` },
              { say: "Así vemos enseguida dónde se anula y podemos estudiar el signo factor a factor." },
            ],
            result: { say: "Factorizada, la derivada nos enseña sus ceros y su signo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "derivadas-ext-por-que-cero",
            question: "¿Por qué buscamos dónde la derivada vale 0?",
            steps: [
              { say: "Pensamos en lo alto de una montaña o el fondo de un valle: ahí la tangente es horizontal." },
              { say: "Una tangente horizontal tiene pendiente 0, así que buscamos dónde f' es 0." },
            ],
            result: { say: "Los máximos y mínimos de una curva suave están donde la derivada se anula." },
          },
          {
            id: "derivadas-ext-0-y-2",
            question: "¿Cómo salen x = 0 y x = 2?",
            steps: [
              { say: "Usamos que un producto es 0 si algún factor es 0.", tex: String.raw`3x\,(x - 2) = 0` },
              { say: "Igualamos cada factor a 0.", tex: String.raw`3x = 0 \to x = 0 \qquad x - 2 = 0 \to x = 2` },
            ],
            result: { say: "Son los ceros de los dos factores." },
          },
          {
            id: "derivadas-ext-siempre-extremo",
            question: "¿Si la derivada es 0, siempre hay un máximo o un mínimo?",
            steps: [
              { say: "Miramos y = x³: su derivada es 3x², que vale 0 en x = 0." },
              { say: "Calculamos el signo a los dos lados: positivo en los dos, así que sigue creciendo." },
            ],
            result: { say: "No: f' = 0 es necesario, pero hay que estudiar el signo para saber si hay extremo." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "derivadas-ext-signo",
            question: "¿Cómo se estudia el signo de la derivada?",
            steps: [
              { say: "Partimos la recta con los ceros: quedan tres trozos, antes de 0, entre 0 y 2, y después de 2." },
              { say: "Probamos un valor de cada trozo en f'.", tex: String.raw`f'(-1) = 9 \qquad f'(1) = -3 \qquad f'(3) = 9` },
              { say: "Leemos los signos: más, menos, más." },
            ],
            result: { say: "Un valor de prueba por trozo basta, porque f' solo cambia de signo en sus ceros." },
          },
          {
            id: "derivadas-ext-signo-crece",
            question: "¿Por qué si la derivada es positiva la función crece?",
            steps: [
              { say: "Recordamos que la derivada es la pendiente de la tangente." },
              { say: "Vemos que con pendiente positiva la recta sube hacia la derecha, y la curva también." },
            ],
            result: { say: "Derivada positiva: crece. Derivada negativa: decrece." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "derivadas-ext-alturas",
            question: "¿De dónde salen 0 y −4?",
            steps: [
              { say: "Sustituimos los x en la función original, no en la derivada.", tex: String.raw`f(0) = 0 - 0 = 0` },
              { say: "Hacemos lo mismo con x = 2.", tex: String.raw`f(2) = 8 - 3 \cdot 4 = 8 - 12 = -4` },
            ],
            result: { say: "Las alturas salen de f, no de f'.", tex: String.raw`(0,\ 0) \qquad (2,\ -4)` },
          },
          {
            id: "derivadas-ext-cual-es-maximo",
            question: "¿Cómo sé cuál es el máximo y cuál el mínimo?",
            steps: [
              { say: "Miramos el signo alrededor de x = 0: pasamos de crecer a decrecer, así que es un máximo." },
              { say: "Alrededor de x = 2 pasamos de decrecer a crecer: es un mínimo." },
            ],
            result: { say: "Sube y luego baja: máximo. Baja y luego sube: mínimo." },
          },
          {
            id: "derivadas-ext-relativo",
            question: "¿Por qué se dice máximo «relativo»?",
            steps: [
              { say: "Calculamos f en un punto más a la derecha.", tex: String.raw`f(4) = 64 - 48 = 16` },
              { say: "Vemos que 16 es mayor que 0: el máximo no es el punto más alto de toda la gráfica." },
            ],
            result: { say: "Es relativo porque solo es el más alto de los puntos de su alrededor." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "derivadas-ext-intervalos",
            question: "¿Cómo se escribe con intervalos?",
            steps: [
              { say: "Juntamos los trozos donde f' es positiva: ahí crece.", tex: String.raw`(-\infty,\ 0) \cup (2,\ +\infty)` },
              { say: "Escribimos el trozo donde f' es negativa: ahí decrece.", tex: String.raw`(0,\ 2)` },
            ],
            result: { say: "Crece en (−∞, 0) y (2, +∞), decrece en (0, 2)." },
          },
        ],
      },
    ],
  },

  /* 5 · Rectángulo de perímetro 20 cm con área máxima → cuadrado de 5 cm. */
  {
    id: "e1b-derivadas-optimizacion",
    setId: "e1b-derivadas",
    index: 9,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "derivadas-opt-areas-distintas",
            question: "Si el perímetro es siempre 20, ¿no tienen todos la misma área?",
            steps: [
              { say: "Probamos con varios rectángulos de perímetro 20.", tex: String.raw`1 \cdot 9 = 9 \qquad 4 \cdot 6 = 24 \qquad 5 \cdot 5 = 25` },
              { say: "Vemos que el área cambia mucho, aunque el perímetro sea el mismo." },
            ],
            result: { say: "No: con el mismo perímetro hay áreas distintas, y buscamos la mayor." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "derivadas-opt-mitad-perimetro",
            question: "¿Por qué x + y = 10 y no 20?",
            steps: [
              { say: "Sumamos los cuatro lados: dos de base x y dos de altura y.", tex: String.raw`2x + 2y = 20` },
              { say: "Dividimos entre 2.", tex: String.raw`x + y = 10` },
            ],
            result: { say: "Una base y una altura suman la mitad del perímetro." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "derivadas-opt-una-variable",
            question: "¿Por qué ponemos el área solo con x?",
            steps: [
              { say: "Partimos del área con dos letras.", tex: String.raw`A = x \cdot y` },
              { say: "Sustituimos la y que hemos despejado, para que quede una función de una sola variable.", tex: String.raw`A(x) = x\,(10 - x)` },
            ],
            result: { say: "Necesitamos una sola variable para poder derivar." },
          },
          {
            id: "derivadas-opt-valores-x",
            question: "¿Qué valores puede tomar x?",
            steps: [
              { say: "Necesitamos que los dos lados sean positivos.", tex: String.raw`x > 0 \qquad 10 - x > 0` },
              { say: "Juntamos las dos condiciones.", tex: String.raw`0 < x < 10` },
            ],
            result: { say: "La base está entre 0 y 10 cm, sin llegar a los extremos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "derivadas-opt-igualar-cero",
            question: "¿Por qué igualamos la derivada a 0?",
            steps: [
              { say: "Buscamos el punto más alto de A(x), y ahí la tangente es horizontal." },
              { say: "Derivamos e igualamos a 0.", tex: String.raw`A'(x) = 10 - 2x = 0` },
              { say: "Despejamos.", tex: String.raw`2x = 10 \to x = 5` },
            ],
            result: { say: "El área máxima está donde la derivada del área se anula." },
          },
          {
            id: "derivadas-opt-signo",
            question: "¿Se puede ver que es máximo sin la segunda derivada?",
            steps: [
              { say: "Estudiamos el signo de A' a los dos lados de 5.", tex: String.raw`A'(4) = 2 \qquad A'(6) = -2` },
              { say: "Vemos que el área crece antes de 5 y decrece después: en 5 hay un máximo." },
            ],
            result: { say: "Sí: el cambio de signo de la derivada, de más a menos, también lo confirma." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "derivadas-opt-cuadrado",
            question: "¿Por qué sale un cuadrado?",
            steps: [
              { say: "Calculamos la altura con x = 5.", tex: String.raw`y = 10 - 5 = 5` },
              { say: "Vemos que base y altura son iguales, y el área es la mayor de todas.", tex: String.raw`A(5) = 5 \cdot 5 = 25` },
              {
                say: "Si repetimos con un perímetro P cualquiera, nos sale siempre x = P/4: un cuadrado.",
                tex: String.raw`A(x) = x \left(\frac{P}{2} - x\right) \to x = \frac{P}{4}`,
              },
            ],
            result: { say: "Con un perímetro fijo, el rectángulo de área máxima es siempre el cuadrado." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-derivadas-definicion",
    setId: "e1b-derivadas",
    index: 2,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "deb1-definicion-1a",
            question: "¿Qué mide ese cociente?",
            steps: [
              { say: "Calculamos la pendiente de la recta que une dos puntos de la curva muy próximos." },
            ],
            result: { say: "Al acercarlos, la tangente." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "deb1-definicion-2a",
            question: "¿Cómo se desarrolla el cubo?",
            steps: [
              { say: "Aplicamos (a + b)³ = a³ + 3a²b + 3ab² + b³ con a = 2 y b = h." },
            ],
            result: { say: "8 + 12h + 6h² + h³." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "deb1-definicion-3a",
            question: "¿Cuadra con la regla?",
            steps: [
              { say: "Derivamos con la regla: 3x², y en 2 sale 12." },
            ],
            result: { say: "Coincide." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-derivadas-cadena",
    setId: "e1b-derivadas",
    index: 5,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "deb1-cadena-1a",
            question: "¿Qué es la de dentro?",
            steps: [
              { say: "Miramos lo que está dentro del paréntesis: es lo que se eleva a 5." },
            ],
            result: { say: "u = 3x² − 1." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "deb1-cadena-2a",
            question: "¿Por qué multiplicar por u′?",
            steps: [
              { say: "Pensamos que si u cambia deprisa, y cambia más deprisa todavía: las velocidades se multiplican." },
            ],
            result: { say: "Regla de la cadena." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "deb1-cadena-3a",
            question: "¿Desarrollo el paréntesis?",
            steps: [
              { say: "Lo dejamos así: desarrollar la potencia cuarta no aporta nada." },
            ],
            result: { say: "Resultado factorizado." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-derivadas-paralela",
    setId: "e1b-derivadas",
    index: 6,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "deb1-paralela-1a",
            question: "¿Por qué la derivada?",
            steps: [
              { say: "Recordamos que la derivada en un punto es la pendiente de la tangente." },
            ],
            result: { say: "3x² − 3." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "deb1-paralela-2a",
            question: "¿Por qué 9?",
            steps: [
              { say: "Comparamos: dos rectas paralelas tienen la misma pendiente." },
            ],
            result: { say: "x² = 4." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "deb1-paralela-3a",
            question: "¿Cómo sale 4?",
            steps: [
              { say: "Sustituimos en la curva: 8 − 6 + 2." },
            ],
            result: { say: "Y en −2, −8 + 6 + 2 = 0." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-derivadas-extremos",
    setId: "e1b-derivadas",
    index: 7,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "deb1-extremos-1a",
            question: "¿Por qué igualar a cero?",
            steps: [
              { say: "Buscamos los puntos de tangente horizontal: ahí puede haber máximo o mínimo." },
            ],
            result: { say: "x = 1 y x = 3." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "deb1-extremos-2a",
            question: "¿Qué dice el signo?",
            steps: [
              { say: "Usamos que si la segunda derivada es negativa la curva es cóncava hacia abajo: es un máximo." },
            ],
            result: { say: "Negativa en 1, positiva en 3." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "deb1-extremos-3a",
            question: "¿Cómo salen 4 y 0?",
            steps: [
              { say: "Sustituimos en f: 1 − 6 + 9 = 4 y 27 − 54 + 27 = 0." },
            ],
            result: { say: "(1, 4) y (3, 0)." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-derivadas-caja",
    setId: "e1b-derivadas",
    index: 10,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "deb1-caja-1a",
            question: "¿Por qué 30 − 2x?",
            steps: [
              { say: "Quitamos un cuadrado en cada extremo de cada lado." },
            ],
            result: { say: "Base (30 − 2x)²." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "deb1-caja-2a",
            question: "¿Por qué −4x?",
            steps: [
              { say: "Derivamos (30 − 2x)² con la cadena: 2(30 − 2x) · (−2)." },
            ],
            result: { say: "Factor común 30 − 2x." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "deb1-caja-3a",
            question: "¿Por qué no 15?",
            steps: [
              { say: "Comprobamos que con x = 15 la base mide 0." },
            ],
            result: { say: "x = 5." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "deb1-caja-4a",
            question: "¿Cómo sé que es máximo?",
            steps: [
              { say: "Probamos x = 4 y x = 6: dan 1 936 y 1 944 cm³, menos que 2 000." },
            ],
            result: { say: "Es el mayor." },
          },
        ],
      },
    ],
  },
];
