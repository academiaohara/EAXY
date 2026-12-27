import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º Bachillerato · Derivadas: dudas de alumno de cada ejercicio del cuaderno
 * `e2b-derivadas` (`src/components/lesson/notebook/ejercicios/bach2/`). Una entrada por ejercicio,
 * con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2B_DERIVADAS: ExerciseDoubts[] = [
  /* 0 · Regla de la cadena: sen(x²) y e^(3x + 1). */
  {
    id: "e2b-derivadas-cadena",
    setId: "e2b-derivadas",
    index: 0,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "d2-cadena-compuesta",
            question: "¿Por qué son funciones compuestas?",
            steps: [
              { say: "Miramos qué hacemos con la x en sen(x²): primero la elevamos al cuadrado y luego hacemos el seno." },
              { say: "Llamamos de dentro a la que actúa primero y de fuera a la última.", tex: String.raw`u = x^2 \qquad f = \operatorname{sen} u` },
              { say: "Hacemos lo mismo en la exponencial: dentro 3x + 1 y fuera e elevado a eso." },
            ],
            result: { say: "Hay una función dentro de otra: por eso usamos la regla de la cadena." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "d2-cadena-por-2x",
            question: "¿Por qué se multiplica por 2x?",
            steps: [
              { say: "Escribimos la regla de la cadena.", tex: String.raw`\big(f(u)\big)' = f'(u) \cdot u'` },
              { say: "Derivamos la de fuera, el seno, y nos da coseno.", tex: String.raw`(\operatorname{sen} u)' = \cos u` },
              { say: "Multiplicamos por la derivada de la de dentro.", tex: String.raw`(x^2)' = 2x` },
            ],
            result: { say: "El 2x es la derivada de lo de dentro." },
          },
          {
            id: "d2-cadena-no-cos-2x",
            question: "¿Por qué no es cos(2x)?",
            steps: [
              { say: "Recordamos que la derivada de fuera se calcula en lo de dentro, sin tocarlo: cos(x²)." },
              { say: "Ponemos la derivada de lo de dentro aparte, multiplicando fuera del coseno." },
            ],
            result: { say: "El x² se queda dentro del coseno y el 2x multiplica fuera.", tex: String.raw`\cos(x^2) \cdot 2x` },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "d2-cadena-exponencial",
            question: "¿Por qué la exponencial se queda igual?",
            steps: [
              { say: "Recordamos que e elevado a x es su propia derivada." },
              { say: "Con la cadena, la exponencial se queda igual y multiplicamos por la derivada del exponente.", tex: String.raw`(e^{u})' = e^{u} \cdot u'` },
            ],
            result: { say: "Se copia la exponencial tal cual y se multiplica por la derivada de lo de arriba." },
          },
          {
            id: "d2-cadena-el-3",
            question: "¿De dónde sale el 3?",
            steps: [
              { say: "Derivamos el exponente: 3x da 3 y el 1 da 0.", tex: String.raw`(3x + 1)' = 3` },
            ],
            result: { say: "El 3 es la derivada del exponente.", tex: String.raw`g'(x) = 3e^{3x + 1}` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "d2-cadena-orden",
            question: "¿Por qué en la solución el 2x va delante?",
            steps: [
              { say: "Escribimos el factor que no es función delante, por costumbre." },
              { say: "Así evitamos confundir cos(x²) · 2x con un coseno de x² por 2x." },
            ],
            result: { say: "Es lo mismo; delante se lee mejor.", tex: String.raw`2x\cos(x^2)` },
          },
        ],
      },
    ],
  },

  /* 1 · Derivabilidad de |x| en x = 0. */
  {
    id: "e2b-derivadas-valor-absoluto",
    setId: "e2b-derivadas",
    index: 1,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "d2-abs-que-es-derivable",
            question: "¿Qué significa que sea derivable en un punto?",
            steps: [
              { say: "Pedimos que exista el límite de la tasa de variación en ese punto.", tex: String.raw`f'(0) = \lim_{h \to 0} \frac{f(h) - f(0)}{h}` },
              { say: "Gráficamente, pedimos que la curva tenga una única tangente ahí." },
            ],
            result: { say: "Derivable es que la pendiente en el punto esté bien definida." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "d2-abs-laterales",
            question: "¿Por qué miramos derivadas laterales?",
            steps: [
              { say: "Escribimos |x| a trozos: cambia de fórmula justo en 0.", tex: String.raw`-x \ \text{si } x < 0 \qquad x \ \text{si } x \geq 0` },
              { say: "Calculamos la pendiente por cada lado por separado." },
            ],
            result: { say: "Donde la fórmula cambia, la pendiente puede ser distinta a cada lado." },
          },
          {
            id: "d2-abs-menos-1",
            question: "¿Por qué a la izquierda sale −1?",
            steps: [
              { say: "Usamos la definición con h negativo: |h| es −h.", tex: String.raw`\frac{\lvert h \rvert - 0}{h} = \frac{-h}{h} = -1` },
              { say: "Con h positivo nos queda h entre h.", tex: String.raw`\frac{h}{h} = 1` },
            ],
            result: { say: "A la izquierda la gráfica es y = −x, de pendiente −1; a la derecha, y = x, de pendiente 1." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "d2-abs-continua",
            question: "Si es continua, ¿no tendría que ser derivable?",
            steps: [
              { say: "Comprobamos que es continua: llega a (0, 0) por los dos lados." },
              { say: "Vemos que aun así hay un pico, con dos pendientes distintas." },
              { say: "Concluimos que derivable implica continua, pero al revés no." },
            ],
            result: { say: "Ser continua no basta para ser derivable: |x| es el ejemplo típico." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "d2-abs-otro-punto",
            question: "¿Es derivable en x = 3?",
            steps: [
              { say: "Vemos que cerca de 3 la función es y = x, sin cambio de fórmula.", tex: String.raw`f'(3) = 1` },
              { say: "Vemos que el único punto problemático es el pico, x = 0." },
            ],
            result: { say: "Sí: |x| es derivable en todos los puntos menos en 0." },
          },
        ],
      },
    ],
  },

  /* 2 · Tangente y normal a y = ln x en x = 1. */
  {
    id: "e2b-derivadas-normal",
    setId: "e2b-derivadas",
    index: 3,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "d2-normal-que-es",
            question: "¿Qué es la recta normal?",
            steps: [
              { say: "Tomamos la tangente en el punto." },
              { say: "Trazamos por el mismo punto la recta perpendicular a ella: esa es la normal." },
            ],
            result: { say: "La normal pasa por el punto y forma un ángulo recto con la tangente." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "d2-normal-ln-1",
            question: "¿Por qué ln 1 = 0?",
            steps: [
              { say: "Recordamos que ln es el exponente al que elevamos e.", tex: String.raw`e^0 = 1 \iff \ln 1 = 0` },
            ],
            result: { say: "El punto de tangencia es (1, 0)." },
          },
          {
            id: "d2-normal-pendiente-1",
            question: "¿Cómo sale la pendiente 1?",
            steps: [
              { say: "Derivamos el logaritmo y sustituimos x = 1.", tex: String.raw`f'(1) = \frac{1}{1} = 1` },
            ],
            result: { say: "La tangente tiene pendiente 1." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "d2-normal-tangente",
            question: "¿Cómo sale y = x − 1?",
            steps: [
              { say: "Escribimos la punto-pendiente con (1, 0) y m = 1.", tex: String.raw`y - 0 = 1 \cdot (x - 1)` },
              { say: "Simplificamos.", tex: String.raw`y = x - 1` },
            ],
            result: { say: "Es la tangente." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "d2-normal-pendiente",
            question: "¿Por qué la pendiente de la normal es −1?",
            steps: [
              { say: "Usamos que dos rectas perpendiculares tienen pendientes que multiplicadas dan −1.", tex: String.raw`m_t \cdot m_n = -1` },
              { say: "Despejamos con m de la tangente igual a 1.", tex: String.raw`m_n = -\frac{1}{m_t} = -\frac{1}{1} = -1` },
            ],
            result: { say: "La pendiente de la normal es la inversa cambiada de signo." },
          },
          {
            id: "d2-normal-ecuacion",
            question: "¿Cómo sale y = −x + 1?",
            steps: [
              { say: "Usamos el mismo punto, (1, 0), con la pendiente −1.", tex: String.raw`y - 0 = -1 \cdot (x - 1)` },
              { say: "Quitamos el paréntesis.", tex: String.raw`y = -x + 1` },
            ],
            result: { say: "Es la normal." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "d2-normal-horizontal",
            question: "¿Y si la tangente fuera horizontal?",
            steps: [
              { say: "Vemos que con pendiente 0 no podemos dividir: la fórmula no sirve." },
              { say: "Pensamos en la perpendicular a una recta horizontal: es vertical, x = x₀." },
            ],
            result: { say: "Si la tangente es horizontal, la normal es la recta vertical que pasa por el punto." },
          },
        ],
      },
    ],
  },

  /* 3 · L'Hôpital: (eˣ − 1 − x)/x² en 0 → 1/2. */
  {
    id: "e2b-derivadas-lhopital",
    setId: "e2b-derivadas",
    index: 4,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "d2-lhop-que-dice",
            question: "¿Qué dice la regla de L'Hôpital?",
            steps: [
              { say: "Tenemos un límite que da 0/0 o infinito entre infinito." },
              { say: "Cambiamos el cociente por el cociente de las derivadas: si este tiene límite, el original vale lo mismo.", tex: String.raw`\lim \frac{f}{g} = \lim \frac{f'}{g'}` },
            ],
            result: { say: "Con 0/0 o infinito entre infinito, derivamos arriba y abajo y volvemos a calcular." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "d2-lhop-por-que-00",
            question: "¿Por qué es 0/0?",
            steps: [
              { say: "Sustituimos x = 0 arriba.", tex: String.raw`e^0 - 1 - 0 = 1 - 1 = 0` },
              { say: "Sustituimos abajo.", tex: String.raw`0^2 = 0` },
            ],
            result: { say: "Arriba y abajo dan 0: se puede aplicar L'Hôpital." },
          },
          {
            id: "d2-lhop-no-cociente",
            question: "¿Hay que usar la regla del cociente?",
            steps: [
              { say: "Vemos que no: derivamos el numerador y el denominador cada uno por su lado." },
              { say: "Derivamos arriba: e elevado a x, menos 0, menos 1.", tex: String.raw`(e^x - 1 - x)' = e^x - 1` },
              { say: "Derivamos abajo.", tex: String.raw`(x^2)' = 2x` },
            ],
            result: { say: "L'Hôpital no es la derivada del cociente: cada parte se deriva aparte." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "d2-lhop-otra-vez",
            question: "¿Por qué hay que aplicarla otra vez?",
            steps: [
              { say: "Sustituimos x = 0 en el nuevo cociente.", tex: String.raw`\frac{e^0 - 1}{2 \cdot 0} = \frac{0}{0}` },
              { say: "Sigue siendo 0/0, así que derivamos de nuevo.", tex: String.raw`(e^x - 1)' = e^x \qquad (2x)' = 2` },
            ],
            result: { say: "Se aplica tantas veces como haga falta, mientras siga saliendo indeterminación." },
          },
          {
            id: "d2-lhop-un-medio",
            question: "¿Por qué e elevado a x entre 2 da 1/2?",
            steps: [
              { say: "Sustituimos x = 0: ya no hay indeterminación.", tex: String.raw`\frac{e^0}{2} = \frac{1}{2}` },
            ],
            result: { say: "El límite es 1/2." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "d2-lhop-comprobar",
            question: "¿Cómo compruebo que da 1/2?",
            steps: [
              { say: "Probamos con x = 0,1.", tex: String.raw`\frac{e^{0{,}1} - 1 - 0{,}1}{0{,}01} \approx \frac{0{,}00517}{0{,}01} \approx 0{,}517` },
              { say: "Vemos que nos acercamos a 0,5." },
            ],
            result: { say: "Con x pequeño sale casi 0,5." },
          },
        ],
      },
    ],
  },

  /* 4 · Curvatura de x³ − 3x: inflexión en (0, 0). */
  {
    id: "e2b-derivadas-curvatura",
    setId: "e2b-derivadas",
    index: 7,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "d2-curv-que-es",
            question: "¿Qué es estudiar la curvatura?",
            steps: [
              { say: "Miramos hacia dónde se dobla la gráfica: como un arco, hacia abajo, o como un valle, hacia arriba." },
              { say: "Buscamos los intervalos de cada forma y los puntos donde cambia." },
            ],
            result: { say: "Es decir dónde es cóncava, dónde convexa y dónde están los puntos de inflexión." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "d2-curv-6x",
            question: "¿Cómo sale 6x?",
            steps: [
              { say: "Derivamos una vez.", tex: String.raw`f'(x) = 3x^2 - 3` },
              { say: "Derivamos otra vez: el −3 desaparece.", tex: String.raw`f''(x) = 6x` },
            ],
            result: { say: "Es la segunda derivada." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "d2-curv-por-que-f2",
            question: "¿Por qué el signo de f'' dice la curvatura?",
            steps: [
              { say: "Vemos que si f'' es positiva, f' crece: las pendientes van aumentando." },
              { say: "Imaginamos la tangente girando hacia arriba según avanzamos: la curva forma un valle." },
              { say: "Si f'' es negativa, las pendientes disminuyen y nos sale un arco." },
            ],
            result: { say: "f'' mide cómo cambia la pendiente: positiva, valle; negativa, arco." },
          },
          {
            id: "d2-curv-nombres",
            question: "¿Por qué mi libro lo llama al revés?",
            steps: [
              { say: "Vemos que «cóncava» y «convexa» dependen de desde dónde se mire la curva." },
              { say: "Usamos aquí cóncava para el arco y convexa para el valle, que es lo habitual en Bachillerato." },
            ],
            result: { say: "Lo seguro es decir «hacia abajo» o «hacia arriba» y fijarse en el criterio del libro." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "d2-curv-inflexion",
            question: "¿Qué es un punto de inflexión y cómo sale (0, 0)?",
            steps: [
              { say: "Llamamos inflexión al punto donde la curva pasa de arco a valle." },
              { say: "Igualamos f'' a 0 y comprobamos el cambio de signo.", tex: String.raw`6x = 0 \to x = 0` },
              { say: "Calculamos la altura en la función original.", tex: String.raw`f(0) = 0 - 0 = 0` },
            ],
            result: { say: "La curvatura cambia en x = 0, y ahí la función vale 0." },
          },
          {
            id: "d2-curv-basta-f2-cero",
            question: "¿Basta con que f'' valga 0?",
            steps: [
              { say: "Miramos y = x⁴: su segunda derivada es 12x², que vale 0 en x = 0." },
              { say: "Vemos que 12x² es positiva a los dos lados: no cambia la curvatura." },
            ],
            result: { say: "No: tiene que cambiar el signo de f'', no solo anularse." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "d2-curv-extremos",
            question: "¿Sirve f'' para los máximos y mínimos?",
            steps: [
              { say: "Buscamos dónde f' se anula.", tex: String.raw`3x^2 - 3 = 0 \to x = \pm 1` },
              { say: "Miramos el signo de f'' en cada uno.", tex: String.raw`f''(-1) = -6 \qquad f''(1) = 6` },
              { say: "Con f'' negativa estamos en un arco: máximo en (−1, 2). Con f'' positiva, mínimo en (1, −2)." },
            ],
            result: { say: "Sí: en un arco el punto de tangente horizontal es máximo, y en un valle, mínimo." },
          },
        ],
      },
    ],
  },

  /* 5 · La lata de un litro: r³ = 500/π, r ≈ 5,42 cm, h = 2r. */
  {
    id: "e2b-derivadas-lata",
    setId: "e2b-derivadas",
    index: 8,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "d2-lata-chapa",
            question: "¿Qué es la chapa usada?",
            steps: [
              { say: "Desmontamos la lata: dos círculos, las tapas, y un rectángulo enrollado, el lateral." },
              { say: "Buscamos que la suma de esas áreas, la superficie total, sea lo más pequeña posible." },
            ],
            result: { say: "Minimizar la chapa es minimizar la superficie total del cilindro." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "d2-lata-volumen",
            question: "¿Por qué el volumen es π r² h?",
            steps: [
              { say: "Calculamos el área de la base, un círculo.", tex: String.raw`\pi r^2` },
              { say: "Multiplicamos por la altura, como en cualquier prisma o cilindro.", tex: String.raw`V = \pi r^2 h` },
            ],
            result: { say: "Volumen de un cilindro: área de la base por altura." },
          },
          {
            id: "d2-lata-despejar-h",
            question: "¿Para qué despejamos h?",
            steps: [
              { say: "Vemos que la superficie depende de r y de h: dos variables." },
              { say: "Usamos la condición del volumen para poner h en función de r, y nos queda una sola variable." },
            ],
            result: { say: "Despejamos h para tener una función de r que podamos derivar." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "d2-lata-lateral",
            question: "¿Por qué el lateral mide 2πrh?",
            steps: [
              { say: "Desenrollamos el lateral: nos queda un rectángulo." },
              { say: "Vemos que su base es lo que rodea la tapa, la longitud de la circunferencia, y su altura es h.", tex: String.raw`2\pi r \cdot h` },
            ],
            result: { say: "El lateral es un rectángulo de 2πr por h." },
          },
          {
            id: "d2-lata-2000-r",
            question: "¿Cómo sale 2 000 entre r?",
            steps: [
              { say: "Sustituimos h en el lateral.", tex: String.raw`2\pi r \cdot \frac{1\,000}{\pi r^2}` },
              { say: "Simplificamos π y una r.", tex: String.raw`= \frac{2\,000}{r}` },
            ],
            result: { say: "El lateral queda solo en función de r." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "d2-lata-derivar",
            question: "¿Cómo se deriva 2 000 entre r?",
            steps: [
              { say: "Lo escribimos como potencia.", tex: String.raw`\frac{2\,000}{r} = 2\,000\,r^{-1}` },
              { say: "Aplicamos la regla de la potencia.", tex: String.raw`-2\,000\,r^{-2} = -\frac{2\,000}{r^2}` },
            ],
            result: { say: "La derivada es −2 000 entre r²." },
          },
          {
            id: "d2-lata-r3",
            question: "¿Cómo se llega a r³ = 500/π?",
            steps: [
              { say: "Pasamos la fracción al otro lado.", tex: String.raw`4\pi r = \frac{2\,000}{r^2}` },
              { say: "Multiplicamos por r².", tex: String.raw`4\pi r^3 = 2\,000` },
              { say: "Dividimos entre 4π.", tex: String.raw`r^3 = \frac{500}{\pi}` },
            ],
            result: { say: "Despejamos r³ y nos queda 500 entre π." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "d2-lata-5-42",
            question: "¿Cómo sale 5,42?",
            steps: [
              { say: "Dividimos 500 entre π.", tex: String.raw`\frac{500}{\pi} \approx 159{,}15` },
              { say: "Hacemos la raíz cúbica.", tex: String.raw`\sqrt[3]{159{,}15} \approx 5{,}42` },
            ],
            result: { say: "El radio óptimo mide unos 5,42 cm." },
          },
          {
            id: "d2-lata-h-2r",
            question: "¿Por qué la altura es justo 2r?",
            steps: [
              { say: "Escribimos h multiplicando arriba y abajo por r.", tex: String.raw`h = \frac{1\,000}{\pi r^2} = \frac{1\,000\,r}{\pi r^3}` },
              { say: "Sustituimos π r³ = 500.", tex: String.raw`h = \frac{1\,000\,r}{500} = 2r` },
            ],
            result: { say: "La altura es el doble del radio: igual al diámetro." },
          },
          {
            id: "d2-lata-minimo",
            question: "¿Cómo sabemos que es un mínimo?",
            steps: [
              { say: "Derivamos otra vez.", tex: String.raw`S''(r) = 4\pi + \frac{4\,000}{r^3}` },
              { say: "Vemos que con r positivo es siempre positiva: la curva es un valle." },
            ],
            result: { say: "S'' positiva: es un mínimo." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "d2-lata-cuanta-chapa",
            question: "¿Cuánta chapa se usa?",
            steps: [
              { say: "Sustituimos r ≈ 5,42 en la superficie.", tex: String.raw`2\pi \cdot 5{,}42^2 + \frac{2\,000}{5{,}42} \approx 184{,}6 + 369{,}0` },
              { say: "Sumamos.", tex: String.raw`S \approx 553{,}6 \text{ cm}^2` },
            ],
            result: { say: "Unos 553,6 cm² de chapa, la menor posible para un litro." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-derivadas-tangente-exp",
    setId: "e2b-derivadas",
    index: 2,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dvb2-tangente-exp-1a",
            question: "¿Por qué 2e elevado a 2x?",
            steps: [
              { say: "Aplicamos la regla de la cadena: la derivada de 2x es 2." },
            ],
            result: { say: "Pendiente 2." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dvb2-tangente-exp-2a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Sustituimos x = 0 en la recta: y = 1, que es el punto de la curva." },
            ],
            result: { say: "Pasa por (0, 1)." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-derivadas-x-elevado-x",
    setId: "e2b-derivadas",
    index: 5,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dvb2-x-elevado-x-1a",
            question: "¿Por qué no es x · x elevado a x − 1?",
            steps: [
              { say: "Comprobamos que la x está en la base y en el exponente: no es una potencia ni una exponencial." },
            ],
            result: { say: "Hace falta el logaritmo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dvb2-x-elevado-x-2a",
            question: "¿Por qué y′/y?",
            steps: [
              { say: "Derivamos ln y con la cadena: uno entre y por la derivada de y." },
            ],
            result: { say: "Derivación implícita." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dvb2-x-elevado-x-3a",
            question: "¿Por qué multiplicar por y?",
            steps: [
              { say: "Despejamos y′ y sustituimos y por x elevado a x." },
            ],
            result: { say: "y′ = x elevado a x por (ln x + 1)." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-derivadas-valor-medio",
    setId: "e2b-derivadas",
    index: 6,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dvb2-valor-medio-1a",
            question: "¿Qué pide el teorema?",
            steps: [
              { say: "Comprobamos las dos hipótesis: continua en el cerrado y derivable en el abierto." },
            ],
            result: { say: "Los polinomios las cumplen." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dvb2-valor-medio-2a",
            question: "¿Qué es la cuerda?",
            steps: [
              { say: "Unimos los puntos (1, 1) y (3, 9) con una recta." },
            ],
            result: { say: "Pendiente 4." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dvb2-valor-medio-3a",
            question: "¿Está c dentro?",
            steps: [
              { say: "Comprobamos que 2 está entre 1 y 3." },
            ],
            result: { say: "Sí." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-derivadas-punto-cercano",
    setId: "e2b-derivadas",
    index: 9,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dvb2-punto-cercano-1a",
            question: "¿Por qué el cuadrado?",
            steps: [
              { say: "Quitamos la raíz de la distancia: donde una es mínima, la otra también." },
            ],
            result: { say: "x² − 3x + 4." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dvb2-punto-cercano-2a",
            question: "¿Es mínimo?",
            steps: [
              { say: "Comprobamos la segunda derivada: 2, positiva." },
            ],
            result: { say: "Mínimo." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dvb2-punto-cercano-3a",
            question: "¿Cómo sale 7/4?",
            steps: [
              { say: "Sustituimos x = 3/2: 9/4 − 9/2 + 4 = 7/4." },
            ],
            result: { say: "Distancia raíz de 7 entre 2." },
          },
        ],
      },
    ],
  },
];
