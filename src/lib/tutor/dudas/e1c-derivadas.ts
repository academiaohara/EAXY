import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º Bachillerato CCSS · Derivadas: dudas de alumno de cada ejercicio del cuaderno
 * `e1c-derivadas` (`src/components/lesson/notebook/ejercicios/ccss1/`). Una entrada por ejercicio,
 * con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1C_DERIVADAS: ExerciseDoubts[] = [
  /* 0 · TVM de B(t) = t² + 2t entre 1 y 3 → 6 (miles de €/año). */
  {
    id: "e1c-derivadas-tvm",
    setId: "e1c-derivadas",
    index: 0,
    course: "1.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "der1c-tvm-de-media",
            question: "¿Qué significa «de media al año»?",
            steps: [
              { say: "Vemos que los beneficios no crecen lo mismo cada año." },
              { say: "Repartimos el aumento total a partes iguales entre los años que pasan." },
            ],
            result: { say: "Es lo que habría crecido cada año si lo hubiera hecho de forma uniforme." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "der1c-tvm-valores",
            question: "¿Cómo salen 3 y 15?",
            steps: [
              { say: "Sustituimos t = 1.", tex: String.raw`B(1) = 1^2 + 2 \cdot 1 = 3` },
              { say: "Sustituimos t = 3.", tex: String.raw`B(3) = 9 + 6 = 15` },
            ],
            result: { say: "3 000 € el primer año y 15 000 € el tercero." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "der1c-tvm-dividir",
            question: "¿Por qué se divide entre 3 − 1?",
            steps: [
              { say: "Calculamos el aumento total.", tex: String.raw`15 - 3 = 12` },
              { say: "Lo repartimos entre los 2 años que pasan de t = 1 a t = 3.", tex: String.raw`12 : 2 = 6` },
            ],
            result: { say: "Crecen 6 mil euros al año de media." },
          },
          {
            id: "der1c-tvm-unidades",
            question: "¿Por qué la respuesta es 6 000 € y no 6 €?",
            steps: [
              { say: "Leemos el enunciado: B está en miles de euros." },
              { say: "Multiplicamos por 1 000.", tex: String.raw`6 \cdot 1\,000 = 6\,000` },
            ],
            result: { say: "6 en miles son 6 000 € al año." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "der1c-tvm-cada-ano",
            question: "¿Crecen 6 000 € cada año exactamente?",
            steps: [
              { say: "Calculamos B(2).", tex: String.raw`B(2) = 4 + 4 = 8` },
              { say: "Vemos que del año 1 al 2 crecen 5 y del 2 al 3 crecen 7: de media, 6." },
            ],
            result: { say: "No: cada año crece distinto; 6 es la media." },
          },
        ],
      },
    ],
  },

  /* 1 · f'(3) para x² con la definición → 6. */
  {
    id: "e1c-derivadas-definicion",
    setId: "e1c-derivadas",
    index: 1,
    course: "1.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "der1c-def-que-es",
            question: "¿Qué es la derivada en un punto?",
            steps: [
              { say: "Calculamos la TVM en un intervalo cada vez más pequeño alrededor de x = 3." },
              { say: "Nos quedamos con el valor al que se acerca: es lo rápido que cambia f justo en 3." },
            ],
            result: { say: "La derivada es la tasa de variación instantánea: la pendiente de la tangente." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "der1c-def-h",
            question: "¿Qué es la h?",
            steps: [
              { say: "Llamamos h a la anchura del intervalo: vamos de 3 a 3 + h." },
              { say: "Escribimos la TVM en ese intervalo.", tex: String.raw`\frac{f(3 + h) - f(3)}{h}` },
              { say: "Hacemos h cada vez más pequeño, sin llegar a 0." },
            ],
            result: { say: "h es lo que nos separamos de 3." },
          },
          {
            id: "der1c-def-9",
            question: "¿De dónde sale el 9?",
            steps: [
              { say: "Calculamos f(3).", tex: String.raw`3^2 = 9` },
            ],
            result: { say: "El 9 es f(3)." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "der1c-def-desarrollar",
            question: "¿Cómo sale 6h + h²?",
            steps: [
              { say: "Desarrollamos el cuadrado de una suma.", tex: String.raw`(3 + h)^2 = 9 + 6h + h^2` },
              { say: "Restamos 9.", tex: String.raw`9 + 6h + h^2 - 9 = 6h + h^2` },
            ],
            result: { say: "El 9 se va y queda 6h + h²." },
          },
          {
            id: "der1c-def-simplificar",
            question: "¿Por qué podemos dividir entre h?",
            steps: [
              { say: "Sacamos h factor común arriba.", tex: String.raw`\frac{h\,(6 + h)}{h}` },
              { say: "Tachamos h porque se acerca a 0 pero no vale 0." },
            ],
            result: { say: "Nos queda 6 + h." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "der1c-def-limite",
            question: "¿Por qué el límite es 6?",
            steps: [
              { say: "Hacemos h muy pequeño.", tex: String.raw`6 + 0{,}01 = 6{,}01 \qquad 6 + 0{,}001 = 6{,}001` },
              { say: "Vemos que nos acercamos a 6." },
            ],
            result: { say: "f'(3) = 6." },
          },
          {
            id: "der1c-def-regla",
            question: "¿Hay una forma más rápida?",
            steps: [
              { say: "Usamos la regla de la potencia.", tex: String.raw`(x^2)' = 2x` },
              { say: "Sustituimos x = 3.", tex: String.raw`2 \cdot 3 = 6` },
            ],
            result: { say: "Sí: las reglas de derivación resumen la definición." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "der1c-def-significado",
            question: "¿Qué significa que f'(3) = 6?",
            steps: [
              { say: "Vemos que justo en x = 3, la función sube 6 por cada unidad de x." },
              { say: "Dibujamos la tangente en (3, 9): tiene pendiente 6." },
            ],
            result: { say: "En x = 3, f crece a ritmo 6." },
          },
        ],
      },
    ],
  },

  /* 2 · e(t) = 5t² + 2t: v(3) = 32 m/s, a = 10 m/s². */
  {
    id: "e1c-derivadas-velocidad",
    setId: "e1c-derivadas",
    index: 3,
    course: "1.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "der1c-vel-relacion",
            question: "¿Qué tiene que ver la velocidad con la derivada?",
            steps: [
              { say: "Recordamos que la velocidad es cuánto espacio recorre por segundo." },
              { say: "Vemos que eso es la tasa de variación del espacio; en un instante, la derivada." },
            ],
            result: { say: "La velocidad es la derivada del espacio." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "der1c-vel-derivar",
            question: "¿Cómo sale 10t + 2?",
            steps: [
              { say: "Derivamos 5t²: baja el 2 y multiplica al 5.", tex: String.raw`(5t^2)' = 10t` },
              { say: "Derivamos 2t: queda 2.", tex: String.raw`(2t)' = 2` },
            ],
            result: { say: "v(t) = 10t + 2." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "der1c-vel-32",
            question: "¿Cómo sale 32?",
            steps: [
              { say: "Sustituimos t = 3 en la velocidad, no en el espacio.", tex: String.raw`10 \cdot 3 + 2 = 32` },
            ],
            result: { say: "A los 3 s va a 32 m/s." },
          },
          {
            id: "der1c-vel-no-espacio",
            question: "¿Por qué no divido el espacio entre el tiempo?",
            steps: [
              { say: "Calculamos así.", tex: String.raw`\frac{e(3)}{3} = \frac{51}{3} = 17` },
              { say: "Vemos que eso es la velocidad media de 0 a 3 s, no la de ese instante." },
            ],
            result: { say: "Espacio entre tiempo da la media; la derivada da la instantánea." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "der1c-vel-aceleracion",
            question: "¿Por qué la aceleración es constante?",
            steps: [
              { say: "Derivamos la velocidad: 10t da 10 y el 2 desaparece.", tex: String.raw`(10t + 2)' = 10` },
              { say: "Vemos que no queda t: la velocidad aumenta 10 m/s cada segundo." },
            ],
            result: { say: "a = 10 m/s², la misma en todo momento." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "der1c-vel-unidades",
            question: "¿Por qué m/s²?",
            steps: [
              { say: "Leemos la aceleración como metros por segundo, cada segundo." },
              { say: "Juntamos los dos segundos en el denominador: m/s²." },
            ],
            result: { say: "m/s²: cuánto cambia la velocidad por segundo." },
          },
        ],
      },
    ],
  },

  /* 3 · x³ − 12x: máx. (−2, 16), mín. (2, −16). */
  {
    id: "e1c-derivadas-extremos",
    setId: "e1c-derivadas",
    index: 4,
    course: "1.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "der1c-ext-que-piden",
            question: "¿Para qué sirve la derivada aquí?",
            steps: [
              { say: "Usamos que el signo de la derivada dice si f sube o baja." },
              { say: "Buscamos los máximos y mínimos donde la derivada vale 0." },
            ],
            result: { say: "Con la derivada sabemos dónde crece, dónde decrece y dónde cambia." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "der1c-ext-cero",
            question: "¿Cómo salen x = 2 y x = −2?",
            steps: [
              { say: "Pasamos el 12 y dividimos entre 3.", tex: String.raw`3x^2 = 12 \to x^2 = 4` },
              { say: "Hacemos la raíz: dos soluciones.", tex: String.raw`x = \pm 2` },
            ],
            result: { say: "La derivada se anula en −2 y en 2." },
          },
          {
            id: "der1c-ext-por-que-cero",
            question: "¿Por qué igualamos a cero?",
            steps: [
              { say: "Vemos que en lo alto de una cima o el fondo de un valle la tangente es horizontal." },
              { say: "Recordamos que una tangente horizontal tiene pendiente 0." },
            ],
            result: { say: "Los extremos están donde f' = 0." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "der1c-ext-signo",
            question: "¿Cómo se estudia el signo de la derivada?",
            steps: [
              { say: "Probamos un valor en cada tramo.", tex: String.raw`f'(-3) = 15 \qquad f'(0) = -12 \qquad f'(3) = 15` },
              { say: "Leemos: positiva, negativa, positiva." },
            ],
            result: { say: "Crece hasta −2, decrece entre −2 y 2, y crece desde 2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "der1c-ext-alturas",
            question: "¿Cómo salen 16 y −16?",
            steps: [
              { say: "Sustituimos en la función, no en la derivada.", tex: String.raw`f(-2) = -8 + 24 = 16` },
              { say: "Hacemos lo mismo con x = 2.", tex: String.raw`f(2) = 8 - 24 = -16` },
            ],
            result: { say: "Máximo en (−2, 16) y mínimo en (2, −16)." },
          },
          {
            id: "der1c-ext-cual",
            question: "¿Cómo sé cuál es el máximo?",
            steps: [
              { say: "Miramos el signo alrededor de −2: pasa de crecer a decrecer, así que es máximo." },
              { say: "Vemos que alrededor de 2 pasa de decrecer a crecer: mínimo." },
            ],
            result: { say: "Sube y baja: máximo. Baja y sube: mínimo." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "der1c-ext-simetria",
            question: "¿Por qué salen alturas opuestas?",
            steps: [
              { say: "Calculamos f(−x).", tex: String.raw`(-x)^3 - 12(-x) = -x^3 + 12x = -f(x)` },
              { say: "Vemos que la función es simétrica respecto del origen." },
            ],
            result: { say: "Por la simetría, el mínimo es el máximo con los signos cambiados." },
          },
        ],
      },
    ],
  },

  /* 4 · Coste marginal C'(20) = 50. */
  {
    id: "e1c-derivadas-marginal",
    setId: "e1c-derivadas",
    index: 7,
    course: "1.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "der1c-marg-que-es",
            question: "¿Qué es el coste marginal?",
            steps: [
              { say: "Nos preguntamos cuánto cuesta fabricar una unidad más, a partir de las que ya hacemos." },
              { say: "Lo calculamos con la derivada del coste." },
            ],
            result: { say: "El coste marginal es lo que cuesta, aproximadamente, la siguiente unidad." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "der1c-marg-derivar",
            question: "¿Cómo sale 2q + 10?",
            steps: [
              { say: "Derivamos término a término.", tex: String.raw`(q^2)' = 2q \qquad (10q)' = 10 \qquad (100)' = 0` },
            ],
            result: { say: "El coste fijo, 100, desaparece al derivar." },
          },
          {
            id: "der1c-marg-fijo",
            question: "¿Por qué desaparece el 100?",
            steps: [
              { say: "Vemos que el 100 son costes fijos: se pagan fabriquemos lo que fabriquemos." },
              { say: "Vemos que no cambian al hacer una unidad más, así que no cuentan en el marginal." },
            ],
            result: { say: "Lo fijo no influye en lo que cuesta una unidad más." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "der1c-marg-50",
            question: "¿Cómo sale 50?",
            steps: [
              { say: "Sustituimos q = 20.", tex: String.raw`2 \cdot 20 + 10 = 50` },
            ],
            result: { say: "C'(20) = 50 €." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "der1c-marg-aproximado",
            question: "¿Por qué «unos» 50 € y no 50 exactos?",
            steps: [
              { say: "Calculamos lo que cuesta de verdad la unidad 21.", tex: String.raw`C(21) - C(20) = 751 - 700 = 51` },
              { say: "Vemos que la derivada da una muy buena aproximación, pero no el valor exacto." },
            ],
            result: { say: "La unidad 21 cuesta 51 €; el marginal la estima en 50 €." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "der1c-marg-sube",
            question: "¿El coste marginal siempre es 50?",
            steps: [
              { say: "Calculamos en q = 40.", tex: String.raw`C'(40) = 80 + 10 = 90` },
              { say: "Vemos que cuantas más unidades, más cuesta cada una nueva." },
            ],
            result: { say: "No: aquí el coste marginal crece con q." },
          },
        ],
      },
    ],
  },

  /* 5 · Beneficio máximo: B(q) = −q² + 70q − 100, q = 35, B = 1 125 €. */
  {
    id: "e1c-derivadas-beneficio",
    setId: "e1c-derivadas",
    index: 8,
    course: "1.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "der1c-ben-ingresos",
            question: "¿Qué son los ingresos?",
            steps: [
              { say: "Multiplicamos las unidades vendidas por el precio de cada una.", tex: String.raw`I(q) = 80q` },
            ],
            result: { say: "Ingresos: lo que entra por las ventas." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "der1c-ben-parentesis",
            question: "¿Por qué el coste va entre paréntesis?",
            steps: [
              { say: "Restamos todo el coste, no solo su primer término." },
              { say: "Quitamos el paréntesis cambiando el signo de cada término.", tex: String.raw`80q - q^2 - 10q - 100` },
              { say: "Agrupamos las q.", tex: String.raw`80q - 10q = 70q` },
            ],
            result: { say: "B(q) = −q² + 70q − 100." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "der1c-ben-derivar",
            question: "¿Cómo sale q = 35?",
            steps: [
              { say: "Derivamos.", tex: String.raw`B'(q) = -2q + 70` },
              { say: "Igualamos a 0 y despejamos.", tex: String.raw`2q = 70 \to q = 35` },
            ],
            result: { say: "El beneficio es máximo con 35 unidades." },
          },
          {
            id: "der1c-ben-signo",
            question: "¿Se puede comprobar que es máximo de otra forma?",
            steps: [
              { say: "Probamos la derivada antes y después de 35.", tex: String.raw`B'(30) = 10 \qquad B'(40) = -10` },
              { say: "Vemos que el beneficio sube hasta 35 y luego baja." },
            ],
            result: { say: "Sí: crece y luego decrece, así que en 35 hay un máximo." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "der1c-ben-cuenta",
            question: "¿De dónde salen −1 225 y 2 450?",
            steps: [
              { say: "Calculamos cada término con q = 35.", tex: String.raw`35^2 = 1\,225 \qquad 70 \cdot 35 = 2\,450` },
              { say: "Sumamos con sus signos.", tex: String.raw`-1\,225 + 2\,450 - 100 = 1\,125` },
            ],
            result: { say: "El beneficio máximo es 1 125 €." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "der1c-ben-mas-unidades",
            question: "¿No se gana más vendiendo más unidades?",
            steps: [
              { say: "Calculamos el beneficio con 50 unidades.", tex: String.raw`-2\,500 + 3\,500 - 100 = 900` },
              { say: "Vemos que es menos: a partir de 35, cada unidad cuesta más de lo que se cobra por ella." },
            ],
            result: { say: "No: pasado el máximo, fabricar más reduce el beneficio." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-derivadas-tangente",
    setId: "e1c-derivadas",
    index: 2,
    course: "1.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dec1-tangente-1a",
            question: "¿Para qué f(3)?",
            steps: [
              { say: "Buscamos el punto por el que pasa la tangente: (3, 2)." },
            ],
            result: { say: "Punto de la curva." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dec1-tangente-2a",
            question: "¿Por qué la derivada?",
            steps: [
              { say: "Recordamos que la derivada en un punto es la pendiente de la tangente." },
            ],
            result: { say: "Pendiente 2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dec1-tangente-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Sustituimos x = 3 en la recta: y = 2." },
            ],
            result: { say: "Pasa por (3, 2)." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-derivadas-ingreso-marginal",
    setId: "e1c-derivadas",
    index: 5,
    course: "1.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dec1-ingreso-marginal-1a",
            question: "¿Qué es marginal?",
            steps: [
              { say: "Medimos cuánto aumenta el ingreso al vender una unidad más." },
            ],
            result: { say: "La derivada." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dec1-ingreso-marginal-2a",
            question: "¿Por qué baja?",
            steps: [
              { say: "Comprobamos que vender más obliga a bajar el precio: cada unidad aporta menos." },
            ],
            result: { say: "50 − q." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dec1-ingreso-marginal-3a",
            question: "¿Es máximo?",
            steps: [
              { say: "Miramos la segunda derivada: −1, negativa." },
            ],
            result: { say: "Máximo en 50." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-derivadas-coste-medio",
    setId: "e1c-derivadas",
    index: 6,
    course: "1.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dec1-coste-medio-1a",
            question: "¿Por qué dividir?",
            steps: [
              { say: "Buscamos lo que cuesta cada unidad, no el total." },
            ],
            result: { say: "Coste medio." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dec1-coste-medio-2a",
            question: "¿Por qué q = 10?",
            steps: [
              { say: "Despejamos q² = 100 y nos quedamos con la raíz positiva." },
            ],
            result: { say: "10 unidades." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dec1-coste-medio-3a",
            question: "¿Cómo sé que es mínimo?",
            steps: [
              { say: "Probamos q = 5 y q = 20: dan 29 y 29, más que 24." },
            ],
            result: { say: "Es el menor." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-derivadas-recaudacion",
    setId: "e1c-derivadas",
    index: 9,
    course: "1.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dec1-recaudacion-1a",
            question: "¿Por qué 400 + 50x?",
            steps: [
              { say: "Sumamos 50 entradas por cada euro de rebaja." },
            ],
            result: { say: "Entradas vendidas." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dec1-recaudacion-2a",
            question: "¿Cómo sale 100x?",
            steps: [
              { say: "Multiplicamos 10 · 50x = 500x y −x · 400 = −400x, y juntamos." },
            ],
            result: { say: "4 000 + 100x − 50x²." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dec1-recaudacion-3a",
            question: "¿Es máximo?",
            steps: [
              { say: "Miramos la segunda derivada: −100, negativa." },
            ],
            result: { say: "Máximo en x = 1." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "dec1-recaudacion-4a",
            question: "¿Y si bajo más?",
            steps: [
              { say: "Calculamos con 8 €: 8 · 500 = 4 000 €, menos que 4 050." },
            ],
            result: { say: "9 € es el mejor." },
          },
        ],
      },
    ],
  },
];
