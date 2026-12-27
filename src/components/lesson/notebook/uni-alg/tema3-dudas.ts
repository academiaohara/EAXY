import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 7 lecciones del Tema 3 de Álgebra Lineal (espacios vectoriales), una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];

export const C01_DOUBTS: Pages = [
  [
    {
      id: "por-que-vectores",
      label: "¿Por qué se llaman vectores si no son flechas?",
      message: "Porque lo que importa es que se pueden sumar y multiplicar por números con las mismas reglas que las flechas.",
      detail: ["Todo lo que se demuestre con esas reglas vale a la vez para flechas, polinomios y matrices."],
    },
    {
      id: "escalar-negativo",
      label: "¿Qué hace multiplicar por un número negativo?",
      message: "Da la vuelta al vector y lo estira o encoge: −½u apunta al lado contrario y mide la mitad.",
    },
  ],
  [
    {
      id: "grado-n",
      label: "¿Por qué $\\mathbb{R}_2[x]$ tiene tres coordenadas?",
      message: "Un polinomio de grado como mucho 2 tiene tres coeficientes: el independiente, el de x y el de x².",
      detail: ["En general, ℝₙ[x] tiene n + 1 coordenadas."],
    },
    {
      id: "grado-exacto",
      label: "¿Y los polinomios de grado exactamente 2?",
      message: "No forman espacio vectorial: x² + (−x² + 1) = 1 tiene grado 0. Por eso se toma «grado como mucho n».",
    },
  ],
  [
    {
      id: "cero-primero",
      label: "¿Por qué se mira primero el vector nulo?",
      message: "Porque es la prueba más rápida: si no está, ya no es subespacio y no hace falta más.",
      detail: ["Si está, todavía hay que comprobar las combinaciones: estar el 0 es necesario, pero no basta."],
    },
    {
      id: "parabola",
      label: "¿Por qué la parábola no es subespacio si pasa por el origen?",
      message: "Porque falla con los productos: (1; 1) está en y = x², pero 2·(1; 1) = (2; 2) no, pues 2 no es 4.",
    },
  ],
  [
    {
      id: "termino-independiente",
      label: "¿Qué falla en $x + 2y = z + 2$?",
      message: "El 2 suelto: el vector nulo da 0 = 2, que es falso.",
      detail: ["Una ecuación lineal con término independiente distinto de 0 nunca da un subespacio."],
    },
    {
      id: "dos-vectores-generico",
      label: "¿Por qué se cogen dos vectores genéricos y no dos concretos?",
      message: "Porque hay que probarlo para todos: con dos concretos solo se ve que funciona en ese caso.",
      detail: ["Para decir que NO es subespacio, en cambio, basta un ejemplo concreto que falle."],
    },
  ],
  [
    {
      id: "reto-suma",
      label: "¿Por qué $u + v$ se sale de la recta?",
      message: "u + v = (0; 2c), y la recta corta al eje y en (0; c). Solo coinciden si 2c = c, es decir, c = 0.",
    },
  ],
];

export const C02_DOUBTS: Pages = [
  [
    {
      id: "encadenar",
      label: "¿Por qué se dibujan las flechas una detrás de otra?",
      message: "Sumar vectores es encadenarlos: el segundo empieza donde acaba el primero, y el resultado va del origen al final.",
    },
  ],
  [
    {
      id: "generado-subespacio",
      label: "¿El subespacio generado es siempre un subespacio?",
      message: "Sí: una combinación de combinaciones vuelve a ser combinación. Es el menor subespacio que contiene a esos vectores.",
    },
    {
      id: "generador-sobra",
      label: "¿Un sistema generador puede tener vectores de sobra?",
      message: "Sí. Tres vectores del plano generan ℝ² si dos no están alineados, aunque el tercero sobre.",
    },
  ],
  [
    {
      id: "columnas",
      label: "¿Por qué los vectores van en columnas y no en filas?",
      message: "Porque cada ecuación es una componente: a·u₁ + b·v₁ = w₁ usa la primera componente de cada vector.",
      detail: ["Para estudiar solo el rango da igual; para leer los coeficientes, van en columnas."],
    },
  ],
  [
    {
      id: "cero-uno",
      label: "¿Qué quiere decir la fila $(0\\ 0 \\mid 1)$?",
      message: "Es la ecuación 0·a + 0·b = 1, que no se cumple nunca: el sistema no tiene solución.",
    },
  ],
  [
    {
      id: "reto-orden",
      label: "¿Importa en qué orden pongo $u$ y $v$?",
      message: "No: la suma es conmutativa. El dibujo recorre primero u, pero el punto final es el mismo.",
    },
  ],
];

export const C03_DOUBTS: Pages = [
  [
    {
      id: "trivial",
      label: "¿No se llega siempre a cero con todos los coeficientes 0?",
      message: "Sí, y por eso no cuenta. Lo que distingue es si hay otra forma de llegar.",
    },
    {
      id: "despejar",
      label: "¿Por qué ligados quiere decir que uno sobra?",
      message: "Si λ₁u₁ + … = 0 con λ₁ ≠ 0, se despeja u₁ como combinación de los demás.",
    },
  ],
  [
    {
      id: "nulo-ligado",
      label: "¿Por qué el vector nulo hace ligado al sistema?",
      message: "Porque 1·0 + 0·u₂ + … = 0 es una combinación nula con un coeficiente distinto de 0.",
    },
    {
      id: "cinco-r4",
      label: "¿Por qué cinco vectores de $\\mathbb{R}^4$ siempre son ligados?",
      message: "En ℝ⁴ no caben más de 4 vectores libres: la matriz con los cinco en filas tiene rango 4 como mucho.",
    },
  ],
  [
    {
      id: "filas-no-cambian",
      label: "¿Las operaciones de fila no cambian los vectores?",
      message: "Cambian los vectores, pero no lo que generan: cada fila nueva es combinación de las de antes, y se puede deshacer.",
    },
  ],
  [
    {
      id: "det-cuadrada",
      label: "¿Cuándo puedo usar el determinante?",
      message: "Cuando hay tantos vectores como componentes: la matriz es cuadrada. Si no, se escalona.",
    },
  ],
  [
    {
      id: "reto-relacion",
      label: "¿Cómo leo la dependencia en las operaciones?",
      message: "La fila nula es F₃ + (F₂ − 2F₁) = u₃ + u₂ − 2u₁ = 0, así que u₃ = 2u₁ − u₂.",
    },
  ],
];

export const C04_DOUBTS: Pages = [
  [
    {
      id: "dos-condiciones",
      label: "¿Por qué hacen falta las dos condiciones?",
      message: "Generador asegura que no falta nada; libre, que no sobra nada. Juntas dan coordenadas únicas.",
    },
  ],
  [
    {
      id: "polinomios-n-mas-1",
      label: "¿Por qué $\\dim \\mathbb{R}_3[x] = 4$ y no 3?",
      message: "Porque la base canónica es 1, x, x², x³: el término independiente también cuenta.",
    },
    {
      id: "completar",
      label: "¿Cómo sé qué vector añadir para completar una base?",
      message: "Se prueban vectores de la canónica y se comprueba que el rango sube. Uno que ya esté en el subespacio no sirve.",
    },
  ],
  [
    {
      id: "unicas",
      label: "¿Por qué las coordenadas son únicas?",
      message: "Si hubiera dos formas, al restarlas saldría una combinación nula con coeficientes no nulos, y la base no sería libre.",
    },
  ],
  [
    {
      id: "distinto-grado",
      label: "¿Por qué $x - 1$ y $x^2 - 1$ son libres?",
      message: "Uno no es múltiplo del otro: tienen distinto grado. Con dos vectores, eso basta.",
    },
  ],
  [
    {
      id: "reto-rejilla",
      label: "¿Cómo se cuentan los pasos en la rejilla inclinada?",
      message: "Avanza dos veces en la dirección de u, hasta (2; 2), y una vez hacia atrás en la de v.",
    },
  ],
];

export const C05_DOUBTS: Pages = [
  [
    {
      id: "columnas-filas",
      label: "¿Los vectores de B van en columnas o en filas?",
      message: "En columnas: así P por las coordenadas es la combinación de los vectores de B.",
    },
  ],
  [
    {
      id: "inversa",
      label: "¿Hace falta calcular la inversa de $P_2$?",
      message: "No: basta resolver el sistema P₂ X = X_C, que es lo mismo y da menos cuentas.",
    },
  ],
  [
    {
      id: "polinomio-coord",
      label: "¿Cómo paso un polinomio a coordenadas?",
      message: "Se toman sus coeficientes en orden: 3 + 2x + x² es (3, 2, 1) en la base 1, x, x².",
    },
  ],
  [
    {
      id: "fracciones",
      label: "¿Es normal que salgan fracciones?",
      message: "Sí: las coordenadas en una base que no es la canónica pueden ser cualquier número real.",
    },
  ],
  [
    {
      id: "reto-derecha",
      label: "¿Por qué la columna derecha acaba siendo las coordenadas?",
      message: "Cuando a la izquierda queda I, el sistema dice directamente a = … y b = …: son las coordenadas en B.",
    },
  ],
];

export const C06_DOUBTS: Pages = [
  [
    {
      id: "parametros-sobra",
      label: "¿Y si uso un generador con vectores de sobra?",
      message: "Las paramétricas siguen describiendo U, pero con parámetros de sobra. Con una base, son los justos.",
    },
  ],
  [
    {
      id: "cuantas",
      label: "¿Cuántas implícitas tiene un plano de $\\mathbb{R}^3$?",
      message: "Una: 3 − 2 = 1. Una recta de ℝ³ tiene dos.",
    },
  ],
  [
    {
      id: "libres",
      label: "¿Qué incógnitas tomo como parámetros?",
      message: "Las que no tienen pivote al escalonar el sistema. Cualquier elección válida da una base distinta del mismo U.",
    },
  ],
  [
    {
      id: "ecuacion-sin-usar",
      label: "¿Por qué la implícita sale de la ecuación que no usamos?",
      message: "Las otras tres sirven para despejar los tres parámetros; la que sobra queda como condición sobre x₁, …, x₄.",
    },
  ],
  [
    {
      id: "reto-implicita",
      label: "¿Cómo se podría hacer sin la regla?",
      message: "U es x + y − z = 0: con (1, 2, a) queda 1 + 2 − a = 0, así que a = 3.",
    },
  ],
];

export const C07_DOUBTS: Pages = [
  [
    {
      id: "union",
      label: "¿Por qué la unión no es subespacio?",
      message: "Con dos rectas, un vector de cada una suma un vector que no está en ninguna de las dos.",
    },
  ],
  [
    {
      id: "contar-dos-veces",
      label: "¿Por qué se resta la intersección?",
      message: "Porque al juntar las bases, los vectores comunes aparecen en las dos y se contarían dos veces.",
    },
  ],
  [
    {
      id: "unicidad",
      label: "¿Por qué la intersección nula da una sola forma de repartir?",
      message: "Si v = u + w = u′ + w′, entonces u − u′ = w′ − w está en U y en W, luego es 0.",
    },
    {
      id: "suplementario-unico",
      label: "¿El suplementario es único?",
      message: "No: depende de qué vectores se añadan al completar la base.",
    },
  ],
  [
    {
      id: "implicita-v",
      label: "¿Cómo se ve que $V$ es $x = y$?",
      message: "Los tres generadores tienen la primera y la segunda componente iguales, y dim V = 3 pide una sola ecuación.",
    },
  ],
  [
    {
      id: "reto-paralelas",
      label: "¿Cómo encuentro $u$ sin probar?",
      message: "Por v se traza la paralela a W; donde corta a U está u. Aquí, en (2; 1).",
    },
  ],
];
