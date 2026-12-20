import type { TestQuestion } from "../types";

const r = String.raw;

/** Tema 1. Modelos lineales. Preguntas propias sobre la teoría del tema, como las cuestiones cortas de examen. */
export const TEMA_1: TestQuestion[] = [
  {
    id: "p7-explicitas",
    lesson: "formular-modelo",
    q: "La restricción implícita $x_i + x_j \\le 1$, para $i = 1, 2, 3$ y $j > i$ (con $j \\le 3$), ¿cuántas restricciones explícitas da?",
    options: ["9", "6", "3", "2"],
    answer: 2,
    steps: [
      {
        say: "Cada combinación de índices que cumple las condiciones da una restricción. Escribimos las parejas con j mayor que i:",
        tex: r`(i,\,j) \in \{(1,\,2),\ (1,\,3),\ (2,\,3)\}`,
      },
      {
        say: "Con i = 3 no hay ningún j mayor hasta 3, así que no da ninguna. Escribimos las tres:",
        tex: r`x_1 + x_2 \le 1;\quad x_1 + x_3 \le 1;\quad x_2 + x_3 \le 1`,
      },
    ],
  },
  {
    id: "p7-vertice",
    lesson: "resolucion-grafica",
    q: "Un modelo lineal tiene región factible acotada y una única solución óptima. ¿Dónde está esa solución?",
    options: [
      "En el centro de la región factible",
      "En un vértice de la región factible",
      "En el punto de la región más alejado del origen",
      "En cualquier punto del borde de la región",
    ],
    answer: 1,
    steps: [
      {
        say: "Los puntos con el mismo valor del objetivo forman una recta, la recta de nivel. Al mejorar z, la recta se desplaza paralela a sí misma.",
        tex: r`z = c_1 x + c_2 y`,
      },
      {
        say: "La empujamos mientras toque la región. El último punto que toca, si es único, es una esquina: un vértice.",
      },
      {
        say: "Si la recta de nivel fuera paralela a un lado, el último contacto sería todo el lado y habría infinitas soluciones; el enunciado dice que es única.",
      },
    ],
  },
  {
    id: "p7-holgura-precio",
    lesson: "resolucion-grafica",
    q: "En el óptimo, una restricción $\\le$ tiene holgura: sobran 2 unidades del recurso. ¿Cuál es su precio sombra?",
    options: ["Cero", "Dos", "Menos dos", "El valor del objetivo dividido entre dos"],
    answer: 0,
    steps: [
      {
        say: "El precio sombra es lo que cambia el óptimo por cada unidad más en el término de la derecha:",
        tex: r`\lambda_i = \frac{\Delta z}{\Delta b_i}`,
      },
      {
        say: "Si sobran 2 unidades, esa restricción no es una de las que forman el vértice óptimo. Con una unidad más sobrarían 3, y el vértice no se mueve.",
        tex: r`\Delta z = 0 \;\Rightarrow\; \lambda_i = 0`,
      },
    ],
  },
  {
    id: "p7-precio-calculo",
    lesson: "resolucion-grafica",
    q: "Con $\\max\\ z = 3x + 2y$, el óptimo es $(4;\\ 4)$ con $z = 20$. Al pasar la restricción $2x + y \\le 12$ a $2x + y \\le 13$, el nuevo óptimo es $(5;\\ 3)$. ¿Cuál es el precio sombra de esa restricción?",
    options: ["21", "2", "13", "1"],
    answer: 3,
    steps: [
      {
        say: "Calculamos el objetivo en el nuevo vértice:",
        tex: r`z' = 3\cdot 5 + 2\cdot 3 = 21`,
      },
      {
        say: "El precio sombra es lo que ha cambiado z al subir una unidad el término de la derecha:",
        tex: r`\lambda = \frac{z' - z}{13 - 12} = \frac{21 - 20}{1} = 1`,
      },
    ],
  },
  {
    id: "p7-infinitas",
    lesson: "resolucion-grafica",
    q: "Al resolver gráficamente, la recta de nivel del objetivo es paralela a la restricción que forma el borde óptimo de la región. ¿Qué ocurre?",
    options: [
      "No hay ninguna solución factible",
      "No hay óptimo: el problema es no acotado",
      "Hay infinitas soluciones óptimas",
      "Hay un único óptimo, en el origen",
    ],
    answer: 2,
    steps: [
      {
        say: "Al empujar la recta de nivel, el último contacto con la región no es un punto: es todo el lado paralelo.",
      },
      {
        say: "Todos los puntos de ese lado dan el mismo valor del objetivo, el mejor posible. Por ejemplo, con el objetivo proporcional a la restricción:",
        tex: r`z = 2x + 2y = 2\,(x + y);\quad x + y \le 8 \;\Rightarrow\; z^* = 16 \text{ en todo el lado}`,
      },
    ],
  },
  {
    id: "p7-mochila",
    lesson: "modelos-clasicos",
    q: "En el problema de la mochila, con un objeto de cada tipo, ¿qué representa la variable $x_i$?",
    options: [
      "El peso del objeto i que se mete en la mochila",
      "La decisión de cargar el objeto i (1) o no (0)",
      "El número de objetos del tipo i que caben en la mochila",
      "La relación entre el valor del objeto i y su peso",
    ],
    answer: 1,
    steps: [
      {
        say: "De cada objeto solo hay uno: la decisión es meterlo o no. Por eso la variable es binaria:",
        tex: r`x_i \in \{0,\,1\}`,
      },
      {
        say: "El peso y el valor son datos. Con la binaria, el modelo queda:",
        tex: r`\max \sum_i v_i\,x_i;\quad \sum_i w_i\,x_i \le W`,
      },
    ],
  },
  {
    id: "p7-transporte-variables",
    lesson: "modelos-clasicos",
    q: "Un problema de transporte tiene 2 almacenes y 3 clientes. ¿Cuántas variables $x_{ij}$ tiene el modelo?",
    options: ["5", "6", "3", "2"],
    answer: 1,
    steps: [
      {
        say: "Hay una variable por cada ruta: lo que se envía del almacén i al cliente j.",
        tex: r`x_{ij}:\ i = 1, 2;\ j = 1, 2, 3`,
      },
      {
        say: "Cada almacén puede enviar a cada cliente:",
        tex: r`2\cdot 3 = 6`,
      },
    ],
  },
  {
    id: "p7-coste-fijo",
    lesson: "variables-binarias",
    q: "Para un coste fijo de puesta en marcha se añade $x \\le M\\,y$, con $y$ binaria y $f\\,y$ en el objetivo de coste. ¿Qué obliga esa restricción?",
    options: [
      "Si $y = 1$, x tiene que valer exactamente M",
      "Si $x = 0$, y tiene que valer 1",
      "Si $y = 0$, x tiene que ser 0",
      "Si $y = 1$, x tiene que ser 0",
    ],
    answer: 2,
    steps: [
      {
        say: "Damos a y sus dos valores. Con y = 0 la restricción queda:",
        tex: r`x \le M\cdot 0 = 0 \;\Rightarrow\; x = 0`,
      },
      {
        say: "Con y = 1 queda x ≤ M, que no molesta si M es mayor que cualquier valor posible de x.",
        tex: r`x \le M`,
      },
      {
        say: "Para producir hay que poner y = 1 y pagar el coste fijo f. Si no se produce, al minimizar el coste el solver pone y = 0.",
      },
    ],
  },
  {
    id: "p7-elegir-m",
    lesson: "variables-binarias",
    q: "En $x \\le M\\,y$, la variable x nunca puede pasar de 400 por la capacidad. ¿Qué valor de M conviene?",
    options: ["$M = 400$", "$M = 10^6$", "$M = 1$", "$M = 0$"],
    answer: 0,
    steps: [
      {
        say: "M tiene que ser al menos el mayor valor posible de x: si fuera menor, con y = 1 recortaría planes buenos.",
        tex: r`M \ge x_{\text{máx}} = 400`,
      },
      {
        say: "Y conviene que sea lo más pequeña posible: con una M enorme, el solver tarda más en encontrar el óptimo entero. La mejor es justo la cota:",
        tex: r`M = 400`,
      },
    ],
  },
  {
    id: "p7-valor-absoluto",
    lesson: "variables-binarias",
    q: "Se quiere $\\min\\ |x - 5|$ con restricciones lineales. ¿Cómo se escribe?",
    options: [
      "$\\min\\ d$ con $d \\ge x - 5$ y $d \\ge 5 - x$",
      "$\\min\\ d$ con $d \\le x - 5$ y $d \\le 5 - x$",
      "$\\max\\ d$ con $d \\ge x - 5$ y $d \\ge 5 - x$",
      "$\\min\\ d$ con $d = x - 5$",
    ],
    answer: 0,
    steps: [
      {
        say: "El valor absoluto es el mayor de los dos números:",
        tex: r`|x - 5| = \max\{x - 5,\ 5 - x\}`,
      },
      {
        say: "Una variable d por encima de los dos está por encima del máximo:",
        tex: r`d \ge x - 5;\quad d \ge 5 - x`,
      },
      {
        say: "Al minimizar d, el solver la baja hasta tocar el mayor de los dos: d acaba siendo el valor absoluto.",
        tex: r`\min\ d`,
      },
    ],
  },
  {
    id: "p7-k-de-n",
    lesson: "disyuncion-logica",
    q: "De tres restricciones, se quiere que se cumplan al menos dos. Con $y_i = 1$ si la restricción i se exige, ¿qué se añade?",
    options: ["$y_1 + y_2 + y_3 \\le 2$", "$y_1 + y_2 + y_3 = 1$", "$y_1 + y_2 + y_3 \\ge 1$", "$y_1 + y_2 + y_3 \\ge 2$"],
    answer: 3,
    steps: [
      {
        say: "Cada restricción se anula con M cuando su binaria vale 0:",
        tex: r`g_i(x) \le b_i + M\,(1 - y_i)`,
      },
      {
        say: "La suma de las binarias cuenta las que se exigen. Que sean al menos dos:",
        tex: r`y_1 + y_2 + y_3 \ge 2`,
      },
    ],
  },
  {
    id: "p7-implicacion",
    lesson: "disyuncion-logica",
    q: "Con a y b binarias (1 si se hace el proyecto A o el B), ¿qué restricción expresa «si se hace A, se hace B»?",
    options: ["$a + b \\le 1$", "$a \\le b$", "$a \\ge b$", "$a + b = 1$"],
    answer: 1,
    steps: [
      {
        say: "Lo único prohibido es hacer A sin B: a = 1 con b = 0.",
        tex: r`(a,\,b) = (1,\,0)\ \text{prohibido}`,
      },
      {
        say: "Probamos a ≤ b con los cuatro casos: solo falla el prohibido.",
        tex: r`0 \le 0;\quad 0 \le 1;\quad 1 \le 1;\quad 1 \le 0\ \text{no}`,
      },
    ],
  },
  {
    id: "p7-disyuncion-signo",
    lesson: "disyuncion-logica",
    q: "Para que la restricción $g(x) \\ge b$ solo rija cuando $y = 1$, ¿cómo se escribe?",
    options: [
      "$g(x) \\ge b + M\\,(1 - y)$",
      "$g(x) \\ge b - M\\,y$",
      "$g(x) \\ge b - M\\,(1 - y)$",
      "$g(x) \\le b + M\\,y$",
    ],
    answer: 2,
    steps: [
      {
        say: "Con y = 1 el término de M se va y queda la restricción original:",
        tex: r`g(x) \ge b - M\cdot 0 = b`,
      },
      {
        say: "Con y = 0, a la derecha queda b − M: un número muy negativo. La restricción ya no limita nada.",
        tex: r`g(x) \ge b - M`,
      },
      {
        say: "En una ≥ se resta M para bajar el límite; en una ≤ se sumaría para subirlo.",
      },
    ],
  },
  {
    id: "p7-libre",
    lesson: "variables-libres-tramos",
    q: "Una variable $x$ puede ser negativa y se escribe $x = x^+ - x^-$, con $x^+,\ x^- \ge 0$. ¿Cómo queda $x = -15$?",
    options: ["$x^+ = 0$ y $x^- = 15$", "$x^+ = -15$ y $x^- = 0$", "$x^+ = 15$ y $x^- = 0$", "$x^+ = 0$ y $x^- = -15$"],
    answer: 0,
    steps: [
      { say: "La resta tiene que dar −15 y ninguna de las dos partes puede ser negativa:", tex: r`x^+ - x^- = -15;\quad x^+,\ x^- \ge 0` },
      { say: "Con la parte positiva a cero, la negativa se lleva todo:", tex: r`x^+ = 0;\quad x^- = 15` },
    ],
  },
  {
    id: "p7-tramos-delta",
    lesson: "variables-libres-tramos",
    q: "Un coste se aproxima por tramos con cortes en $80$; $100$; $120$ y $140$, con una cantidad $x_i$ y una binaria $\delta_i$ por tramo. ¿Qué valores representan $x = 110$?",
    options: [
      "$\delta_1 = \delta_2 = 1$; $x_1 = 100$ y $x_2 = 10$",
      "$\delta_2 = 1$ y $x_2 = 10$; el resto, a cero",
      "Todas las $\delta_i = 1$ y $x_2 = 110$",
      "$\delta_2 = 1$ y $x_2 = 110$; el resto, a cero",
    ],
    answer: 3,
    steps: [
      { say: "El 110 está entre 100 y 120: cae en el segundo tramo.", tex: r`100 \le 110 \le 120` },
      { say: "Solo puede haber una binaria a 1, y x es la cantidad de ese tramo:", tex: r`\delta_2 = 1;\quad x_2 = 110` },
    ],
  },
  {
    id: "p7-tramos-binarias",
    lesson: "variables-libres-tramos",
    q: "Se minimiza un coste por tramos cuyas pendientes bajan, por descuentos por volumen. ¿Por qué hacen falta binarias?",
    options: [
      "Porque la función tiene más de un tramo y cada uno pide la suya",
      "Porque el solver llenaría antes el último tramo, el más barato",
      "Porque las cantidades de cada tramo tienen que ser números enteros",
      "Porque sin binarias el modelo lineal no tiene ninguna solución",
    ],
    answer: 1,
    steps: [
      { say: "Sin binarias, x es la suma de trozos y cada trozo cuesta su pendiente:", tex: r`x = y_1 + y_2 + y_3` },
      { say: "Si las pendientes bajan, el último trozo es el más barato. El solver lo llenaría sin pasar por los otros, y eso no es la función." },
    ],
  },
  {
    id: "p7-dominado",
    lesson: "multiobjetivo-pareto",
    q: "Se maximiza $f_1$ y se minimiza $f_2$. Con los puntos $A(6;\\ 3)$, $B(4;\\ 2)$, $C(5;\\ 4)$ y $D(7;\\ 5)$, escritos como $(f_1;\\ f_2)$, ¿cuál está dominado?",
    options: ["A", "B", "C", "D"],
    answer: 2,
    steps: [
      {
        say: "Un punto domina a otro si es igual o mejor en los dos objetivos y mejor en alguno. Aquí, mejor es más f₁ y menos f₂.",
      },
      {
        say: "Comparamos C con A: A tiene más f₁ y menos f₂.",
        tex: r`6 \ge 5;\quad 3 \le 4`,
      },
      {
        say: "A es mejor que C en los dos: A domina a C. Los otros tres no los domina nadie: cada uno gana en algo a los demás.",
      },
    ],
  },
  {
    id: "p7-meta-desviacion",
    lesson: "programacion-metas",
    q: "La meta es que el stock no pase de 150: $s + n - p = 150$. ¿Qué desviación se minimiza?",
    options: ["La n, la desviación por defecto", "La n y la p a la vez", "La p, la desviación por exceso", "Ninguna, porque es una meta dura"],
    answer: 2,
    steps: [
      {
        say: "n mide lo que falta hasta 150 y p lo que se pasa:",
        tex: r`s = 150 - n + p`,
      },
      {
        say: "La meta es «no más de 150»: quedarse por debajo es bueno y pasarse, malo. Se minimiza solo la desviación mala:",
        tex: r`\min\ p`,
      },
    ],
  },
  {
    id: "p7-coste-reducido",
    lesson: "resolver-solver",
    q: "En la salida del solver, una variable vale 0 y tiene coste reducido $-5$ en un problema de maximizar. ¿Qué significa?",
    options: [
      "Que vale 0 porque falta capacidad para fabricarla",
      "Que si se fabricara, el objetivo subiría 5 por unidad",
      "Que su precio sombra es 5",
      "Que forzar una unidad haría bajar el objetivo en 5",
    ],
    answer: 3,
    steps: [
      {
        say: "El coste reducido de una variable que vale 0 dice cuánto cambia el objetivo por cada unidad que se obligue a usar:",
        tex: r`\Delta z = \bar c_j\cdot\Delta x_j = -5\cdot 1`,
      },
      {
        say: "Al maximizar, bajar z es empeorar: por eso el óptimo no la usa. Su coste reducido tendría que llegar a 0 para que entrase.",
      },
    ],
  },
];
