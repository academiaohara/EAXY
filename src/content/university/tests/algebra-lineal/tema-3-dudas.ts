import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;

/** Tema 3. Espacios vectoriales: «¿por qué?» de cada paso, por id de pregunta. */
export const DUDAS_TEMA_3: TestDoubts = {
  "a3-subespacio-vf": [
    { at: 1, doubts: [duda("a3-sv-forma", "¿Por qué los vectores son de la forma (a, 0, a, 0)?", [
      { say: "Usamos las condiciones: la tercera componente es igual a la primera.", tex: r`z = x = a` },
      { say: "Las otras dos valen 0.", tex: r`y = t = 0` },
    ], "Solo queda libre un número, a.")] },
    { at: 2, doubts: [duda("a3-sv-multiplos", "¿Por qué los múltiplos de un vector forman un subespacio?", [
      { say: "Sumamos dos múltiplos del mismo vector.", tex: r`\lambda a\,u + \mu b\,u` },
      { say: "Sacamos factor común: vuelve a ser un múltiplo.", tex: r`(\lambda a + \mu b)\,u` },
    ], "Es la recta generada por (1, 0, 1, 0).")] },
  ],
  "a3-dim-polinomios": [
    { at: 1, doubts: [duda("a3-dp-cuatro", "¿Por qué cuatro y no tres?", [
      { say: "Contamos los coeficientes de un polinomio de grado como mucho 3.", tex: r`a,\ b,\ c,\ d` },
      { say: "Notamos que el término independiente también cuenta.", tex: r`a \cdot 1` },
    ], "Hay un coeficiente más que el grado.")] },
    { at: 2, doubts: [duda("a3-dp-libres", "¿Por qué son libres 1, x, x² y x³?", [
      { say: "Igualamos a cero una combinación suya.", tex: r`a + bx + cx^2 + dx^3 = 0` },
      { say: "Un polinomio es el nulo solo si todos sus coeficientes son 0.", tex: r`a = b = c = d = 0` },
    ], "Libres y generadores: son base.")] },
  ],
  "a3-combinacion": [
    { at: 1, doubts: [duda("a3-co-forma", "¿Cómo sale (λ, μ, λ + μ)?", [
      { say: "Multiplicamos cada vector por su número.", tex: r`(\lambda, 0, \lambda) + (0, \mu, \mu)` },
      { say: "Sumamos componente a componente.", tex: r`(\lambda,\ \mu,\ \lambda + \mu)` },
    ], "La tercera componente es la suma de las otras dos.")] },
    { at: 2, doubts: [duda("a3-co-igualar", "¿Por qué tiene que salir 3 en la tercera?", [
      { say: "Igualamos las dos primeras componentes.", tex: r`\lambda = 1,\quad \mu = a` },
      { say: "Sustituimos en la tercera, que vale 3.", tex: r`1 + a = 3` },
    ], "Solo a = 2 cumple las tres ecuaciones.")] },
  ],
  "a3-generador-vf": [
    { at: 1, doubts: [duda("a3-gv-cero", "¿Por qué ponemos un 0 al vector nuevo?", [
      { say: "Partimos de una combinación de los vectores de antes.", tex: r`v = \lambda_1 u_1 + \dots + \lambda_k u_k` },
      { say: "Añadimos el vector nuevo con coeficiente 0, que no cambia nada.", tex: r`+\ 0 \cdot w` },
    ], "Todo lo que se generaba se sigue generando.")] },
    { at: 2, doubts: [duda("a3-gv-dentro", "¿Por qué importa que el vector añadido esté en V?", [
      { say: "Imaginamos que añadimos uno de fuera de V.", tex: r`w \notin V` },
      { say: "Vemos que entonces se generaría algo más grande que V.", tex: r`\langle u_1, \dots, w \rangle \ne V` },
    ], "Por eso el vector tiene que ser de V.")] },
  ],
  "a3-ligado-vf": [
    { at: 1, doubts: [duda("a3-lv-cuatro", "¿Por qué no caben más de 4 libres?", [
      { say: "Escribimos los vectores como filas en coordenadas de una base.", tex: r`5 \text{ filas},\ 4 \text{ columnas}` },
      { say: "Recordamos que el rango no puede superar el número de columnas.", tex: r`\operatorname{rg} \le 4` },
    ], "Como mucho hay 4 pivotes.")] },
    { at: 2, doubts: [duda("a3-lv-ligados", "¿Por qué rango menor que 5 quiere decir ligados?", [
      { say: "Recordamos el criterio: son libres si el rango es igual al número de vectores.", tex: r`\text{libres} \iff \operatorname{rg} = 5` },
      { say: "Comparamos con lo que tenemos.", tex: r`\operatorname{rg} \le 4 < 5` },
    ], "No hace falta saber cuáles son los vectores.")] },
  ],
  "a3-param-k": [
    { at: 1, doubts: [duda("a3-pk-det", "¿Cómo sale −1 − k?", [
      { say: "Desarrollamos por la primera fila.", tex: r`1(0 \cdot k - 1 \cdot 1) - 1(1 \cdot k - 1 \cdot 0) + 0` },
      { say: "Operamos.", tex: r`-1 - k` },
    ], "El tercer adjunto va multiplicado por 0.")] },
    { at: 2, doubts: [duda("a3-pk-cero", "¿Por qué determinante 0 quiere decir dependientes?", [
      { say: "Recordamos que con la matriz cuadrada, determinante 0 es rango menor que 3.", tex: r`\operatorname{rg} < 3` },
      { say: "Comparamos con el número de vectores.", tex: r`3 \text{ vectores}` },
    ], "Rango menor que el número de vectores: ligados.")] },
  ],
  "a3-polinomios-vf": [
    { at: 1, doubts: [duda("a3-pv-coord", "¿Cómo pasamos los polinomios a coordenadas?", [
      { say: "Escribimos los coeficientes en el orden 1, x, x², x³.", tex: r`1 + x^3 = 1 + 0x + 0x^2 + 1x^3` },
      { say: "Tomamos la lista.", tex: r`(1, 0, 0, 1)` },
    ], "Los otros dos se hacen igual.")] },
    { at: 2, doubts: [duda("a3-pv-libres", "¿Cómo vemos que son libres?", [
      { say: "Miramos las tres últimas componentes: cada uno tiene su 1 en un sitio distinto.", tex: r`x^3,\ x^2,\ x` },
      { say: "Concluimos que ninguno es combinación de los otros.", tex: r`\operatorname{rg} = 3` },
    ], "Tres libres dentro de V: la dimensión de V es al menos 3.")] },
  ],
  "a3-r4-vf": [
    { at: 1, doubts: [duda("a3-rv-escalonar", "¿Cómo sale la tercera fila?", [
      { say: "Sumamos la primera a la tercera.", tex: r`(-1,0,1,1) + (1,2,-1,3) = (0,2,0,4)` },
      { say: "Restamos dos veces la segunda.", tex: r`(0,2,0,4) - 2(0,1,2,3) = (0,0,-4,-2)` },
    ], "Queda escalonada.")] },
    { at: 2, doubts: [duda("a3-rv-dim", "¿Por qué tres libres impiden dimensión 2?", [
      { say: "Recordamos que en un espacio de dimensión 2 no caben 3 vectores libres.", tex: r`\dim V = 2 \Rightarrow \text{a lo sumo 2 libres}` },
      { say: "Comparamos con lo que tenemos.", tex: r`3 > 2` },
    ], "La dimensión de V es al menos 3.")] },
  ],
  "a3-coordenadas": [
    { at: 1, doubts: [duda("a3-cd-sistema", "¿Cómo salen las dos ecuaciones?", [
      { say: "Hacemos la combinación.", tex: r`a(1,1) + b(-1,1) = (a - b,\ a + b)` },
      { say: "Igualamos con (3, 1).", tex: r`a - b = 3,\quad a + b = 1` },
    ], "Es un sistema 2 por 2.")] },
    { at: 2, doubts: [duda("a3-cd-resolver", "¿Por qué sumamos las ecuaciones?", [
      { say: "Notamos que b aparece con signos opuestos.", tex: r`(a - b) + (a + b) = 2a` },
      { say: "Despejamos a y sustituimos.", tex: r`a = 2,\quad b = 1 - 2 = -1` },
    ], "Comprobamos: 2(1, 1) − (−1, 1) = (3, 1).")] },
  ],
  "a3-cambio": [
    { at: 1, doubts: [duda("a3-cb-columna", "¿Por qué P por (1, 0, 0) da la primera columna?", [
      { say: "Multiplicamos fila por columna: de cada fila solo queda su primer número.", tex: r`P \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix} = \begin{pmatrix} p_{11} \\ p_{21} \\ p_{31} \end{pmatrix}` },
      { say: "Leemos el resultado: es la primera columna.", tex: r`\text{columna } 1` },
    ], "Con las demás coordenadas unitarias salen las demás columnas.")] },
    { at: 2, doubts: [duda("a3-cb-primer", "¿Por qué tiene que salir el primer vector de B?", [
      { say: "Escribimos el primer vector de B en su propia base.", tex: r`u_1 = 1 \cdot u_1 + 0 \cdot u_2 + 0 \cdot u_3` },
      { say: "Aplicamos P, que pasa de coordenadas en B a canónicas.", tex: r`P\,(1, 0, 0)^t = u_1` },
    ], "Por eso cada columna es un vector de B en la canónica.")] },
  ],
  "a3-cambio-polinomio": [
    { at: 1, doubts: [duda("a3-cp-agrupar", "¿Cómo agrupamos?", [
      { say: "Sumamos todo lo que no lleva x.", tex: r`a + b + c` },
      { say: "Sumamos lo que lleva x y lo que lleva x².", tex: r`(b + c)x + cx^2` },
    ], "Ya se puede igualar coeficiente a coeficiente.")] },
    { at: 2, doubts: [duda("a3-cp-resolver", "¿Por qué de abajo arriba?", [
      { say: "Empezamos por la ecuación con una sola incógnita.", tex: r`c = 1` },
      { say: "Sustituimos en las de arriba.", tex: r`b + 1 = 2,\quad a + 1 + 1 = 3` },
    ], "Sale (1, 1, 1) en B.")] },
  ],
  "a3-implicitas-n": [
    { at: 1, doubts: [duda("a3-in-quita", "¿Por qué cada implícita quita una dimensión?", [
      { say: "Pensamos las implícitas como un sistema homogéneo.", tex: r`\dim U = n - \operatorname{rg}` },
      { say: "Notamos que cada ecuación independiente sube el rango en 1.", tex: r`\operatorname{rg} = \text{n.º de implícitas}` },
    ], "Despejando sale la fórmula.")] },
    { at: 2, doubts: [duda("a3-in-cuenta", "¿Cómo queda la cuenta?", [
      { say: "Restamos.", tex: r`5 - 2 = 3` },
      { say: "Comprobamos al revés: tres ecuaciones en cinco incógnitas dejan dos libres.", tex: r`5 - 3 = 2` },
    ], "Hacen falta tres implícitas.")] },
  ],
  "a3-implicita": [
    { at: 1, doubts: [duda("a3-im-rango", "¿Por qué el determinante tiene que ser 0?", [
      { say: "Pedimos que (x, y, z) sea combinación de los dos generadores.", tex: r`\operatorname{rg} = 2` },
      { say: "Recordamos que con una matriz 3 por 3, rango 2 es determinante 0.", tex: r`\det = 0` },
    ], "Esa igualdad es la implícita.")] },
    { at: 2, doubts: [duda("a3-im-desarrollo", "¿Cómo sale x + y − z?", [
      { say: "Desarrollamos por la primera fila.", tex: r`1(z - y) - 0 + 1(0 - x)` },
      { say: "Cambiamos el signo a todo.", tex: r`x + y - z = 0` },
    ], "Comprobamos con (1, 0, 1): 1 + 0 − 1 = 0.")] },
  ],
  "a3-grassmann": [
    { at: 1, doubts: [duda("a3-gr-formula", "¿Por qué se resta la intersección?", [
      { say: "Juntamos una base de U y una de W.", tex: r`3 + 3 = 6 \text{ vectores}` },
      { say: "Notamos que los de la intersección se cuentan dos veces.", tex: r`- \dim(U \cap W)` },
    ], "Restándolos sale la dimensión de la suma.")] },
    { at: 2, doubts: [duda("a3-gr-despejar", "¿Cómo despejamos?", [
      { say: "Pasamos la dimensión de la intersección al otro lado.", tex: r`\dim(U \cap W) = 3 + 3 - 4` },
      { say: "Operamos.", tex: r`2` },
    ], "La intersección es un plano.")] },
  ],
  "a3-directa-vf": [
    { at: 1, doubts: [duda("a3-dv-restar", "¿Por qué la resta está en los dos?", [
      { say: "Notamos que u − u′ es resta de dos vectores de U.", tex: r`u - u' \text{ en } U` },
      { say: "Notamos que w′ − w es resta de dos vectores de W, y son el mismo vector.", tex: r`w' - w \text{ en } W` },
    ], "Es un vector común a U y a W.")] },
    { at: 2, doubts: [duda("a3-dv-nulo", "¿Por qué tiene que ser el nulo?", [
      { say: "Recordamos que suma directa quiere decir intersección nula.", tex: r`U \cap W = \{0\}` },
      { say: "Concluimos que el vector común es 0.", tex: r`u = u',\quad w = w'` },
    ], "El reparto es único.")] },
  ],
  "a3-interseccion": [
    { at: 1, doubts: [duda("a3-it-juntar", "¿Por qué se juntan las implícitas?", [
      { say: "Pedimos que el vector esté en U: cumple z = t.", tex: r`z = t` },
      { say: "Pedimos que esté también en V: cumple x = y.", tex: r`x = y` },
    ], "La intersección cumple las dos.")] },
    { at: 2, doubts: [duda("a3-it-base", "¿Qué base tiene la intersección?", [
      { say: "Tomamos x = a y z = b libres.", tex: r`(a,\ a,\ b,\ b)` },
      { say: "Separamos.", tex: r`a(1,1,0,0) + b(0,0,1,1)` },
    ], "Dos vectores: dimensión 2.")] },
  ],
};
