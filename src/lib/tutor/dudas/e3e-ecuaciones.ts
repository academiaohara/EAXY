import type { ExerciseDoubts } from "../doubts";

/**
 * 3.º ESO: dudas de alumno de cada ejercicio del cuaderno `e3e-ecuaciones`
 * (`src/components/lesson/notebook/ejercicios/eso3/EcuacionesEjercicios.tsx`). Una entrada por ejercicio, con `index`
 * desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E3E_ECUACIONES: ExerciseDoubts[] = [
  /* 0 · 3(x − 2) − 2(x + 1) = 4 → x = 12. */
  {
    id: "e3e-ecuaciones-parentesis",
    setId: "e3e-ecuaciones",
    index: 0,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ec3-par-quitar",
            question: "¿Cómo se quita un paréntesis con un número delante?",
            steps: [
              { say: "Multiplicamos el número de fuera por cada término de dentro.", tex: String.raw`3\,(x - 2) = 3 \cdot x - 3 \cdot 2 = 3x - 6` },
              { say: "No multiplicamos solo el primero: el 3 afecta a la x y al 2." },
            ],
            result: { say: "El número de fuera multiplica a todo lo de dentro." },
          },
          {
            id: "ec3-par-menos-2",
            question: "¿Por qué −2(x + 1) da −2x − 2?",
            steps: [
              { say: "Multiplicamos −2 por x.", tex: String.raw`-2 \cdot x = -2x` },
              { say: "Multiplicamos −2 por +1: menos por más da menos.", tex: String.raw`-2 \cdot 1 = -2` },
            ],
            result: { say: "El menos de delante pasa a los dos términos.", tex: String.raw`-2x - 2` },
          },
          {
            id: "ec3-par-error",
            question: "¿Y si escribo −2x + 2?",
            steps: [
              { say: "Seguimos con ese error.", tex: String.raw`3x - 6 - 2x + 2 = 4 \to x - 4 = 4 \to x = 8` },
              { say: "Comprobamos x = 8 en la ecuación original.", tex: String.raw`3 \cdot 6 - 2 \cdot 9 = 18 - 18 = 0` },
            ],
            result: { say: "Da 0 y no 4: olvidar cambiar el segundo signo da una solución falsa." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ec3-par-reducir",
            question: "¿De dónde sale x − 8?",
            steps: [
              { say: "Juntamos las x.", tex: String.raw`3x - 2x = x` },
              { say: "Juntamos los números: −6 y −2 son 8 en negativo.", tex: String.raw`-6 - 2 = -8` },
            ],
            result: { say: "Sumamos x con x y números con números.", tex: String.raw`x - 8 = 4` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ec3-par-pasar",
            question: "¿Por qué el 8 pasa sumando?",
            steps: [
              { say: "Sumamos 8 a los dos lados: así la igualdad sigue siendo cierta.", tex: String.raw`x - 8 + 8 = 4 + 8` },
              { say: "A la izquierda vemos que el −8 y el +8 se anulan.", tex: String.raw`x = 12` },
            ],
            result: { say: "«Pasar sumando» es sumar lo mismo a los dos lados." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ec3-par-10-13",
            question: "¿De dónde salen el 10 y el 13?",
            steps: [
              { say: "Calculamos lo de dentro de cada paréntesis con x = 12.", tex: String.raw`12 - 2 = 10 \qquad 12 + 1 = 13` },
              { say: "Multiplicamos y restamos.", tex: String.raw`3 \cdot 10 - 2 \cdot 13 = 30 - 26 = 4` },
            ],
            result: { say: "Son los paréntesis con x = 12." },
          },
          {
            id: "ec3-par-por-que-comprobar",
            question: "¿Hace falta comprobar siempre?",
            steps: [
              { say: "Sustituimos en la ecuación original, no en un paso intermedio que podría tener ya un error." },
              { say: "Si da lo mismo que el otro lado, estamos seguros de la solución." },
            ],
            result: { say: "No es obligatorio, pero es la forma de saber que no nos hemos equivocado." },
          },
        ],
      },
    ],
  },

  /* 1 · x² − 49 = 0 → ±7. */
  {
    id: "e3e-ecuaciones-sin-x",
    setId: "e3e-ecuaciones",
    index: 1,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "ec3-sinx-incompleta",
            question: "¿Qué quiere decir que es incompleta?",
            steps: [
              { say: "Comparamos con la forma general: le falta el término con x sola.", tex: String.raw`ax^2 + bx + c = 0 \qquad b = 0` },
              { say: "Por eso la podemos resolver sin la fórmula." },
            ],
            result: { say: "Le falta un término, y se resuelve de forma más directa." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "ec3-sinx-despejar",
            question: "¿Por qué el 49 pasa positivo?",
            steps: [{ say: "Sumamos 49 a los dos lados.", tex: String.raw`x^2 - 49 + 49 = 0 + 49 \to x^2 = 49` }],
            result: { say: "Lo que resta en un lado pasa sumando al otro." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ec3-sinx-dos-signos",
            question: "¿Por qué −7 también es solución?",
            steps: [
              { say: "Elevamos −7 al cuadrado: menos por menos da más.", tex: String.raw`(-7)^2 = 49` },
              { say: "Vemos que 7 y −7 cumplen los dos x² = 49." },
            ],
            result: { say: "Un número positivo tiene dos raíces cuadradas: una positiva y otra negativa." },
          },
          {
            id: "ec3-sinx-negativo",
            question: "¿Y si fuera x² = −49?",
            steps: [
              { say: "Buscamos un número que al cuadrado dé negativo." },
              { say: "No lo encontramos: cualquier número al cuadrado da positivo o cero." },
            ],
            result: { say: "No tendría solución." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ec3-sinx-comprobar",
            question: "¿Cómo compruebo las soluciones?",
            steps: [
              { say: "Sustituimos x = 7.", tex: String.raw`49 - 49 = 0` },
              { say: "Sustituimos x = −7: el cuadrado es el mismo.", tex: String.raw`(-7)^2 - 49 = 0` },
            ],
            result: { say: "Las dos dan 0: son solución." },
          },
        ],
      },
    ],
  },

  /* 2 · x² − 5x = 0 → 0, 5. */
  {
    id: "e3e-ecuaciones-sin-c",
    setId: "e3e-ecuaciones",
    index: 4,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ec3-sinc-factor",
            question: "¿Por qué sacamos la x fuera?",
            steps: [
              { say: "Vemos que los dos términos llevan x.", tex: String.raw`x^2 = x \cdot x \qquad 5x = 5 \cdot x` },
              { say: "La sacamos como factor común y queda un producto.", tex: String.raw`x\,(x - 5) = 0` },
            ],
            result: { say: "Así convertimos la ecuación en un producto igual a cero." },
          },
          {
            id: "ec3-sinc-dividir",
            question: "¿Y si divido entre x?",
            steps: [
              { say: "Dividimos entre x y nos queda x − 5 = 0, es decir, x = 5." },
              { say: "Vemos que hemos perdido x = 0, que también es solución.", tex: String.raw`0^2 - 5 \cdot 0 = 0` },
            ],
            result: { say: "Dividir entre x pierde la solución x = 0: no se hace." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ec3-sinc-producto-cero",
            question: "¿Por qué si un producto es cero lo es algún factor?",
            steps: [
              { say: "Multiplicamos dos números distintos de cero: nunca sale cero.", tex: String.raw`3 \cdot 4 = 12 \qquad (-2) \cdot 5 = -10` },
              { say: "Solo obtenemos cero si uno de los dos es cero." },
            ],
            result: { say: "Para que el producto valga 0, algún factor tiene que valer 0." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ec3-sinc-dos",
            question: "¿Cómo salen 0 y 5?",
            steps: [
              { say: "Igualamos el primer factor, x, a cero.", tex: String.raw`x = 0` },
              { say: "Igualamos el segundo y despejamos.", tex: String.raw`x - 5 = 0 \to x = 5` },
            ],
            result: { say: "Cada factor da una solución." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ec3-sinc-siempre-0",
            question: "¿Siempre sale x = 0 en este tipo?",
            steps: [
              { say: "Sustituimos x = 0 en cualquier ecuación sin término independiente: todos los términos llevan x y se anulan." },
            ],
            result: { say: "Sí: cuando falta el número suelto, x = 0 es siempre una solución." },
          },
        ],
      },
    ],
  },

  /* 3 · x² − 5x + 6 = 0 → 3, 2. */
  {
    id: "e3e-ecuaciones-formula",
    setId: "e3e-ecuaciones",
    index: 5,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ec3-form-signo-b",
            question: "¿Por qué b es −5 y no 5?",
            steps: [
              { say: "Leemos el número que acompaña a la x con el signo que tiene delante.", tex: String.raw`x^2 - 5x + 6 = x^2 + (-5)\,x + 6` },
            ],
            result: { say: "El signo va con el coeficiente: b = −5." },
          },
          {
            id: "ec3-form-a-1",
            question: "¿Por qué a = 1 si no pone nada?",
            steps: [{ say: "Leemos x² como 1 · x²: el 1 no se escribe, pero está.", tex: String.raw`x^2 = 1 \cdot x^2` }],
            result: { say: "Cuando no hay número delante, el coeficiente es 1." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ec3-form-25",
            question: "¿Por qué b² es 25 y no −25?",
            steps: [{ say: "Elevamos −5 al cuadrado: menos por menos da más.", tex: String.raw`(-5)^2 = 25` }],
            result: { say: "b² siempre es positivo." },
          },
          {
            id: "ec3-form-24",
            question: "¿De dónde sale el 24?",
            steps: [{ say: "Calculamos 4 · a · c.", tex: String.raw`4 \cdot 1 \cdot 6 = 24` }],
            result: { say: "Δ = 25 − 24 = 1." },
          },
          {
            id: "ec3-form-cuantas",
            question: "¿Cómo sé cuántas soluciones hay?",
            steps: [
              { say: "Miramos el signo del discriminante." },
              { say: "Si es positivo tenemos dos; si es 0, una; si es negativo, ninguna." },
            ],
            result: { say: "Δ = 1 es positivo: dos soluciones." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ec3-form-5-arriba",
            question: "¿Por qué arriba pone 5 si b es −5?",
            steps: [
              { say: "Recordamos que la fórmula empieza por −b, el opuesto de b.", tex: String.raw`x = \frac{-b \pm \sqrt{\Delta}}{2a}` },
              { say: "Calculamos el opuesto de −5.", tex: String.raw`-(-5) = 5` },
            ],
            result: { say: "−b = 5." },
          },
          {
            id: "ec3-form-abajo-2",
            question: "¿Por qué abajo hay un 2?",
            steps: [{ say: "Calculamos 2a con a = 1.", tex: String.raw`2 \cdot 1 = 2` }],
            result: { say: "El denominador es 2a = 2." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ec3-form-separar",
            question: "¿Cómo salen el 6 y el 4?",
            steps: [{ say: "Sumamos la raíz para una solución y la restamos para la otra.", tex: String.raw`5 + 1 = 6 \qquad 5 - 1 = 4` }],
            result: { say: "Dividimos entre 2: x = 3 y x = 2." },
          },
          {
            id: "ec3-form-comprobar",
            question: "¿Cómo compruebo x = 3?",
            steps: [{ say: "Sustituimos.", tex: String.raw`9 - 15 + 6 = 0` }],
            result: { say: "Da 0: es solución. Con x = 2: 4 − 10 + 6 = 0." },
          },
        ],
      },
    ],
  },

  /* 4 · x² + 2x + 5 = 0 → sin solución. */
  {
    id: "e3e-ecuaciones-sin-solucion",
    setId: "e3e-ecuaciones",
    index: 9,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ec3-nosol-delta",
            question: "¿De dónde sale −16?",
            steps: [
              { say: "Identificamos a = 1, b = 2 y c = 5." },
              { say: "Calculamos b² − 4ac.", tex: String.raw`4 - 20 = -16` },
            ],
            result: { say: "El discriminante vale −16." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ec3-nosol-raiz",
            question: "¿Por qué no existe la raíz de −16?",
            steps: [
              { say: "Buscamos un número que multiplicado por sí mismo dé −16." },
              { say: "Probamos 4 y −4: los dos dan +16.", tex: String.raw`4 \cdot 4 = 16 \qquad (-4) \cdot (-4) = 16` },
            ],
            result: { say: "Ningún número al cuadrado da negativo: no hay raíz real." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ec3-nosol-parabola",
            question: "¿Qué tiene que ver con la parábola?",
            steps: [
              { say: "Dibujamos y = x² + 2x + 5 y buscamos dónde corta al eje, donde y = 0." },
              { say: "Vemos que su punto más bajo está en (−1, 4): toda la curva queda por encima.", tex: String.raw`(-1)^2 + 2 \cdot (-1) + 5 = 4` },
            ],
            result: { say: "Si no toca el eje, no hay ninguna x que haga la expresión 0." },
          },
          {
            id: "ec3-nosol-mal",
            question: "¿Significa que me he equivocado?",
            steps: [
              { say: "Revisamos la cuenta: si está bien, simplemente la ecuación no tiene solución." },
              { say: "Lo damos como respuesta, igual que una solución." },
            ],
            result: { say: "No: «no tiene solución real» es una respuesta correcta." },
          },
        ],
      },
    ],
  },

  /* 5 · Rectángulo de 60 m² con largo = ancho + 4 → 6 × 10. */
  {
    id: "e3e-ecuaciones-rectangulo",
    setId: "e3e-ecuaciones",
    index: 10,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ec3-rect-x-mas-4",
            question: "¿Por qué el largo es x + 4?",
            steps: [
              { say: "Leemos el enunciado: el largo mide 4 m más que el ancho." },
              { say: "Al ancho, x, le sumamos 4.", tex: String.raw`\text{largo} = x + 4` },
            ],
            result: { say: "«4 más que» se traduce como + 4." },
          },
          {
            id: "ec3-rect-area",
            question: "¿Por qué se multiplican?",
            steps: [{ say: "Calculamos el área de un rectángulo: ancho por largo.", tex: String.raw`x \cdot (x + 4) = 60` }],
            result: { say: "El área es base por altura." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ec3-rect-forma-general",
            question: "¿Cómo se llega a x² + 4x − 60 = 0?",
            steps: [
              { say: "Quitamos el paréntesis.", tex: String.raw`x^2 + 4x = 60` },
              { say: "Pasamos el 60 restando para dejar 0 a la derecha.", tex: String.raw`x^2 + 4x - 60 = 0` },
            ],
            result: { say: "Dejamos todo a un lado para usar la fórmula." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ec3-rect-240",
            question: "¿Por qué se suma 240?",
            steps: [
              { say: "Calculamos −4ac con c = −60.", tex: String.raw`-4 \cdot 1 \cdot (-60) = 240` },
              { say: "Lo sumamos al 16 de b².", tex: String.raw`16 + 240 = 256` },
            ],
            result: { say: "c es negativo, así que −4ac sale positivo." },
          },
          {
            id: "ec3-rect-raiz-256",
            question: "¿Cómo sé que la raíz de 256 es 16?",
            steps: [{ say: "Multiplicamos 16 por 16.", tex: String.raw`16 \cdot 16 = 256` }],
            result: { say: "16² = 256." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ec3-rect-soluciones",
            question: "¿Cómo salen 6 y −10?",
            steps: [{ say: "Hacemos las dos cuentas.", tex: String.raw`\frac{-4 + 16}{2} = \frac{12}{2} = 6 \qquad \frac{-4 - 16}{2} = \frac{-20}{2} = -10` }],
            result: { say: "Salen x = 6 y x = −10." },
          },
          {
            id: "ec3-rect-descartar",
            question: "¿Por qué se descarta −10 si cumple la ecuación?",
            steps: [
              { say: "Comprobamos que −10 sí cumple la ecuación.", tex: String.raw`(-10) \cdot (-6) = 60` },
              { say: "Pero recordamos que x es un ancho, una longitud: no puede ser negativa." },
            ],
            result: { say: "Cumple la ecuación, pero no tiene sentido en el problema." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ec3-rect-comprobar",
            question: "¿Cómo compruebo las medidas?",
            steps: [
              { say: "Calculamos el largo: 6 + 4 = 10." },
              { say: "Multiplicamos.", tex: String.raw`6 \cdot 10 = 60` },
            ],
            result: { say: "Área 60 m² y el largo es 4 más que el ancho: correcto." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-ecuaciones-boligrafo",
    setId: "e3e-ecuaciones",
    index: 2,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ecu3-bol-barato",
            question: "¿Por qué x al bolígrafo?",
            steps: [
              { say: "Elegimos lo más pequeño: así los demás precios salen como múltiplos de x, sin fracciones." },
            ],
            result: { say: "Bolígrafo x, cuaderno 2x, carpeta 10x." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ecu3-bol-suma",
            question: "¿Por qué los sumamos?",
            steps: [
              { say: "Pagamos las tres cosas juntas: el total es la suma de los tres precios." },
            ],
            result: { say: "La ecuación sale del dato del total." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ecu3-bol-13",
            question: "¿De dónde sale 13x?",
            steps: [
              { say: "Sumamos los coeficientes: 1 + 2 + 10 = 13." },
            ],
            result: { say: "13x = 16,90, y x = 1,30." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ecu3-bol-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Sumamos 1,30 + 2,60 + 13 = 16,90." },
            ],
            result: { say: "Coincide con lo pagado." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-ecuaciones-cuadrado-triple",
    setId: "e3e-ecuaciones",
    index: 3,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ecu3-cua-traducir",
            question: "¿Cómo se traduce?",
            steps: [
              { say: "Escribimos «el cuadrado de un número» como x² y «su triple» como 3x." },
              { say: "Restamos y lo igualamos a 40." },
            ],
            result: { say: "x² − 3x = 40." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ecu3-cua-cero",
            question: "¿Por qué se iguala a cero?",
            steps: [
              { say: "Usamos la fórmula, que solo sirve con la ecuación en la forma ax² + bx + c = 0." },
            ],
            result: { say: "a = 1, b = −3 y c = −40." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ecu3-cua-discriminante",
            question: "¿Por qué 9 + 160?",
            steps: [
              { say: "Calculamos b² − 4ac: (−3)² = 9, y −4 · 1 · (−40) = +160." },
            ],
            result: { say: "El discriminante es 169." },
          },
          {
            id: "ecu3-cua-menos-b",
            question: "¿Por qué arriba pone 3 y no −3?",
            steps: [
              { say: "Escribimos −b en la fórmula: el opuesto de −3 es 3." },
            ],
            result: { say: "−b = 3." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ecu3-cua-dos",
            question: "¿Valen las dos?",
            steps: [
              { say: "Comprobamos 8: 64 − 24 = 40." },
              { say: "Comprobamos −5: 25 + 15 = 40." },
            ],
            result: { say: "El enunciado no pide que sea positivo: valen las dos." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-ecuaciones-edades",
    setId: "e3e-ecuaciones",
    index: 6,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ecu3-eda-x",
            question: "¿Por qué sumamos x a todos?",
            steps: [
              { say: "Dejamos pasar el mismo tiempo para todos: cada uno cumple x años más." },
            ],
            result: { say: "Edades futuras: 8 + x, 10 + x y 40 + x." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ecu3-eda-dos-x",
            question: "¿Por qué los hijos suman 2x y el padre solo x?",
            steps: [
              { say: "Contamos: son dos hijos y cada uno cumple x años, así que entre los dos ganan 2x." },
              { say: "El padre, en cambio, solo cumple x: lo vemos en la ecuación." },
            ],
            result: { say: "Por eso la suma de los hijos alcanza al padre." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ecu3-eda-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos las edades dentro de 22 años: 30, 32 y 62." },
              { say: "Sumamos las de los hijos: 30 + 32 = 62." },
            ],
            result: { say: "Coincide con el padre." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-ecuaciones-consecutivos",
    setId: "e3e-ecuaciones",
    index: 7,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ecu3-con-siguiente",
            question: "¿Por qué x + 1?",
            steps: [
              { say: "Sumamos 1 al primero para tener el siguiente entero." },
            ],
            result: { say: "Consecutivos: x y x + 1." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ecu3-con-cuadrado",
            question: "¿Por qué (x + 1)² no es x² + 1?",
            steps: [
              { say: "Aplicamos el cuadrado de una suma: x² + 2 · x · 1 + 1²." },
            ],
            result: { say: "Falta el doble producto si no lo desarrollamos bien." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ecu3-con-dividir",
            question: "¿Se puede dividir entre 2?",
            steps: [
              { say: "Dividimos los dos lados entre 2: el otro lado es 0 y sigue siendo 0." },
            ],
            result: { say: "Las soluciones no cambian y los números son más pequeños." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ecu3-con-negativos",
            question: "¿Valen los negativos?",
            steps: [
              { say: "Comprobamos: (−10)² + (−9)² = 100 + 81 = 181." },
              { say: "Releemos el enunciado: pide enteros, no positivos." },
            ],
            result: { say: "Sí, hay dos parejas." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-ecuaciones-rectangulo",
    setId: "e3e-ecuaciones",
    index: 8,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ecu3-rec-area",
            question: "¿Por qué se multiplican?",
            steps: [
              { say: "Calculamos el área de un rectángulo multiplicando base por altura." },
            ],
            result: { say: "x(x + 7) = 408." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ecu3-rec-forma",
            question: "¿Qué valen a, b y c?",
            steps: [
              { say: "Leemos los coeficientes en orden: a = 1, b = 7, c = −408." },
            ],
            result: { say: "Ya podemos usar la fórmula." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ecu3-rec-raiz",
            question: "¿Cómo sé que la raíz de 1 681 es 41?",
            steps: [
              { say: "Probamos: 40² = 1 600, un poco menos; 41² = 1 681." },
            ],
            result: { say: "Es un cuadrado exacto." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ecu3-rec-negativa",
            question: "¿Y la otra solución?",
            steps: [
              { say: "Calculamos (−7 − 41) : 2 = −24: un lado no puede medir −24 cm." },
            ],
            result: { say: "Descartamos la negativa por el contexto." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-ecuaciones-triangulo",
    setId: "e3e-ecuaciones",
    index: 11,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ecu3-tri-8",
            question: "¿Por qué la hipotenusa es x + 8?",
            steps: [
              { say: "Partimos del cateto largo, x + 7, y le sumamos 1." },
            ],
            result: { say: "Hipotenusa = x + 8." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ecu3-tri-pitagoras",
            question: "¿Qué lado va solo?",
            steps: [
              { say: "Dejamos la hipotenusa sola en un lado: es el lado mayor, frente al ángulo recto." },
            ],
            result: { say: "Cateto² + cateto² = hipotenusa²." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ecu3-tri-reducir",
            question: "¿Cómo queda x² − 2x − 15?",
            steps: [
              { say: "Restamos x² + 16x + 64 a los dos lados." },
              { say: "Nos queda 2x² − x² = x², 14x − 16x = −2x y 49 − 64 = −15." },
            ],
            result: { say: "x² − 2x − 15 = 0." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ecu3-tri-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos 5² + 12² = 25 + 144 = 169." },
              { say: "Comparamos con 13² = 169." },
            ],
            result: { say: "Es el famoso triángulo 5, 12, 13." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-ecuaciones-mezcla",
    setId: "e3e-ecuaciones",
    index: 12,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ecu3-mez-coste",
            question: "¿Por qué multiplicamos kilos por precio?",
            steps: [
              { say: "Obtenemos los euros que cuesta cada ingrediente: kilos por euros cada kilo." },
            ],
            result: { say: "Azúcar 12 €; miel 4,5x €." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ecu3-mez-peso",
            question: "¿Por qué 10 + x?",
            steps: [
              { say: "Juntamos los dos ingredientes: los kilos se suman." },
            ],
            result: { say: "La mezcla pesa 10 + x kg." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ecu3-mez-precios",
            question: "¿Por qué no sumo los precios?",
            steps: [
              { say: "Sumamos costes, no precios: el precio por kilo de la mezcla es una media." },
            ],
            result: { say: "Coste de los ingredientes = coste de la mezcla." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ecu3-mez-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos el coste: 12 + 4,5 · 3,75 = 28,875 €." },
              { say: "Lo dividimos entre 13,75 kg: 2,10 €/kg." },
            ],
            result: { say: "Cuadra." },
          },
        ],
      },
    ],
  },
];
