import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 10 lecciones del Tema 4 de Cálculo (funciones de varias variables), una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];

export const V01_DOUBTS: Pages = [
  [
    { id: "dominio-region", label: "¿Por qué el dominio es una región?", message: "Porque cada entrada es un punto (x; y) del plano: los puntos válidos forman una zona, no un intervalo." },
    { id: "borde", label: "¿El borde entra en el dominio?", message: "Depende de la condición: con raíces (≥ 0) entra; con logaritmos o denominadores (> 0, ≠ 0) no." },
  ],
  [
    { id: "tres-dimensiones", label: "¿Por qué hacen falta tres dimensiones?", message: "Dos para la entrada (x; y) y una para la salida z = f(x; y): la gráfica vive en el espacio." },
    { id: "esfera", label: "¿Por qué sale media esfera?", message: "z = √(4 − x² − y²) equivale a x² + y² + z² = 4 con z ≥ 0: la mitad de arriba de la esfera de radio 2." },
  ],
  [
    { id: "nivel-vacio", label: "¿Puede una curva de nivel estar vacía?", message: "Sí: si c no es un valor de f. Para x² + y², las de c negativo no tienen ningún punto." },
    { id: "nivel-se-cortan", label: "¿Pueden cortarse dos curvas de nivel?", message: "No: en un punto f tiene un solo valor, así que no puede estar en dos niveles distintos." },
  ],
  [
    { id: "varias-condiciones", label: "¿Y si hay varias condiciones?", message: "El dominio es la intersección: los puntos que cumplen todas a la vez." },
    { id: "reconocer", label: "¿Cómo reconozco la curva?", message: "Despejando y o completando cuadrados: y = algo de x es una curva gráfica; x² + y² = r² es una circunferencia." },
  ],
  [
    { id: "reto-valor", label: "¿Qué nivel tiene P?", message: "El que da f en P: se sustituye x = 1 e y = 2 en x² + y²." },
    { id: "reto-radio", label: "¿Por qué el corte es una circunferencia?", message: "x² + y² = c es la circunferencia de centro el origen y radio √c." },
  ],
];

export const V02_DOUBTS: Pages = [
  [
    { id: "bola", label: "¿Qué es una bola en el plano?", message: "Los puntos a distancia menor que r del centro: un disco sin su circunferencia." },
    { id: "acumulacion", label: "¿Por qué el punto tiene que ser de acumulación?", message: "Para que haya puntos del dominio tan cerca como se quiera; si no, no hay forma de acercarse." },
  ],
  [
    { id: "rectas-iguales", label: "¿Si todas las rectas dan lo mismo, existe el límite?", message: "No necesariamente: puede fallar por una parábola u otra curva. Solo sirve para probar que no existe." },
    { id: "elegir-camino", label: "¿Qué caminos pruebo?", message: "Primero los ejes y las rectas y = mx; si salen iguales, curvas como y = x² o x = y²." },
  ],
  [
    { id: "sin-theta", label: "¿Por qué h(r) no puede depender de θ?", message: "Porque la cota tiene que valer a la vez en todas las direcciones; si depende de θ, puede no tender a 0 igual en todas." },
    { id: "otro-punto", label: "¿Y si el límite no es en el origen?", message: "Se traslada: x = x₀ + r cos θ, y = y₀ + r sen θ." },
  ],
  [
    { id: "primero-caminos", label: "¿Por qué probar caminos antes de polares?", message: "Porque son rápidos y, si dan valores distintos, ya hemos terminado: el límite no existe." },
    { id: "candidato", label: "¿De dónde sale el l de polares?", message: "Del valor que dan los caminos: es el único candidato posible." },
  ],
  [
    { id: "reto-sustituir", label: "¿Cómo se calcula el límite por y = mx?", message: "Se sustituye y por mx y se simplifica x²: queda (1 − m²)/(1 + m²), sin x." },
    { id: "reto-por-que-basta", label: "¿Por qué con dos rectas basta?", message: "Si existiera el límite, todas las trayectorias darían el mismo valor; con dos distintas, no existe." },
  ],
];

export const V03_DOUBTS: Pages = [
  [
    { id: "constante", label: "¿Por qué y se trata como una constante?", message: "Porque fx mide el cambio de f cuando solo cambia x: y se queda en y₀ todo el rato." },
    { id: "notacion", label: "¿Qué significa ∂?", message: "Es la d de derivada parcial: indica que hay más variables y solo se deriva respecto de una." },
  ],
  [
    { id: "dos-cortes", label: "¿Cómo se ven las dos parciales en la superficie?", message: "Como las pendientes de las dos curvas que salen al cortar por y = y₀ y por x = x₀." },
    { id: "no-continua", label: "¿Cómo puede haber parciales sin continuidad?", message: "Las parciales solo miran los dos ejes; f puede saltar en otras direcciones." },
  ],
  [
    { id: "producto", label: "¿Y si hay un producto de x por y?", message: "y es un número: la derivada de x²y respecto de x es 2xy, como la de 5x² es 10x." },
    { id: "cadena", label: "¿Se usa la regla de la cadena?", message: "Sí: sen(xy) respecto de x da cos(xy) por la derivada de xy respecto de x, que es y." },
  ],
  [
    { id: "trozos", label: "¿Y en un punto donde f está definida a trozos?", message: "Se usa la definición: el límite del cociente incremental con t, usando el valor de f en el punto." },
    { id: "orden", label: "¿Importa qué parcial calculo primero?", message: "No: son independientes." },
  ],
  [
    { id: "reto-corte", label: "¿Por qué la curva es 2x²?", message: "Porque con y = 2, f = x² · 2." },
    { id: "reto-tangente", label: "¿Cómo sé que es tangente?", message: "Porque cerca de P toca la curva sin cortarla: queda por debajo a los dos lados." },
  ],
];

export const V04_DOUBTS: Pages = [
  [
    { id: "parciales-no-bastan", label: "¿Por qué no basta con que existan las parciales?", message: "Porque solo miran dos direcciones; la diferenciabilidad pide que el plano aproxime en todas." },
    { id: "norma", label: "¿Por qué se divide entre √(h² + k²)?", message: "Es la distancia recorrida: el error tiene que ser pequeño incluso comparado con ella." },
  ],
  [
    { id: "lineal", label: "¿Por qué la diferencial es lineal?", message: "Porque es h por un número más k por otro: un producto escalar con el gradiente." },
    { id: "aproximar", label: "¿Para qué sirve la aproximación?", message: "Para estimar f cerca de un punto conocido y para propagar errores de medida." },
  ],
  [
    { id: "contiene-tangentes", label: "¿Por qué el plano contiene las dos tangentes?", message: "Con y = y₀ queda z = z₀ + fx(x − x₀): la tangente del corte en x. Igual con x = x₀." },
    { id: "normal", label: "¿Por qué (fx; fy; −1) es perpendicular?", message: "El plano se escribe fx(x − x₀) + fy(y − y₀) − (z − z₀) = 0: los coeficientes dan el vector normal." },
  ],
  [
    { id: "solo-diferenciable", label: "¿Y si f no es diferenciable en el punto?", message: "Entonces no hay plano tangente, aunque existan las parciales." },
    { id: "z0", label: "¿Me dan z₀?", message: "Normalmente no: se calcula sustituyendo el punto en f." },
  ],
  [
    { id: "reto-a", label: "¿Qué pendiente debe tener en x?", message: "La de la curva azul en la dirección x: fx = −2x en x = −1." },
    { id: "reto-b", label: "¿Y en y?", message: "fy = −y en y = −1." },
  ],
];

export const V05_DOUBTS: Pages = [
  [
    { id: "unitario", label: "¿Por qué u tiene que ser unitario?", message: "Para que la derivada mida el cambio por unidad de distancia; con un vector más largo saldría multiplicada por su módulo." },
    { id: "parciales", label: "¿Las parciales son derivadas direccionales?", message: "Sí: fx es la de u = (1; 0) y fy la de u = (0; 1)." },
  ],
  [
    { id: "perpendicular", label: "¿Por qué el gradiente es perpendicular al nivel?", message: "A lo largo de la curva de nivel f no cambia: la derivada en su dirección tangente es 0, y eso es ∇f · u = 0." },
    { id: "nulo", label: "¿Y si el gradiente es (0; 0)?", message: "Todas las derivadas direccionales son 0: es un punto crítico." },
  ],
  [
    { id: "coseno", label: "¿De dónde sale el coseno?", message: "Del producto escalar: ∇f · u = |∇f| · |u| · cos α, y |u| = 1." },
    { id: "minima", label: "¿La mínima es la contraria?", message: "Sí: con α = 180° el coseno es −1." },
  ],
  [
    { id: "tres-variables", label: "¿Con tres variables funciona igual?", message: "Sí: el gradiente tiene tres componentes y u también." },
    { id: "hacia-q", label: "¿Por qué Q − P?", message: "Es el vector que va de P a Q: la dirección pedida." },
  ],
  [
    { id: "reto-gradiente", label: "¿Cuánto vale el gradiente en P?", message: "(2x; 2y) en (−1; 1): (−2; 2)." },
    { id: "reto-angulo", label: "¿Qué ángulo tiene (−2; 2)?", message: "Apunta hacia arriba a la izquierda, en la bisectriz del segundo cuadrante." },
  ],
];

export const V06_DOUBTS: Pages = [
  [
    { id: "cuantas", label: "¿Por qué salen cuatro?", message: "Cada una de las dos parciales se puede derivar respecto de x o de y: dos por dos." },
    { id: "orden-notacion", label: "¿fxy es primero x o primero y?", message: "Primero x y después y. En la notación ∂²f/∂y∂x se lee de derecha a izquierda." },
  ],
  [
    { id: "cuando-falla", label: "¿Pueden ser distintas las cruzadas?", message: "Sí, si no son continuas en el punto; pasa con algunas funciones a trozos." },
    { id: "ahorra", label: "¿Para qué sirve Schwarz?", message: "Para calcular una sola cruzada y saber que la hessiana es simétrica." },
  ],
  [
    { id: "simetrica", label: "¿Por qué la hessiana es simétrica?", message: "Porque por Schwarz fxy = fyx: los elementos de fuera de la diagonal coinciden." },
    { id: "n-variables", label: "¿Y con n variables?", message: "Es una matriz n × n con todas las segundas." },
  ],
  [
    { id: "punto", label: "¿Sustituyo antes o después de derivar?", message: "Después: se deriva con x e y libres y al final se pone el punto." },
    { id: "hessiano", label: "¿Hessiano y hessiana son lo mismo?", message: "No: la hessiana es la matriz y el hessiano, su determinante." },
  ],
];

export const V07_DOUBTS: Pages = [
  [
    { id: "filas", label: "¿Cuántas filas y columnas tiene la jacobiana?", message: "Una fila por coordenada de salida (m) y una columna por variable (n)." },
    { id: "gradiente-fila", label: "¿Y si la salida es un número?", message: "La jacobiana es una sola fila: el gradiente." },
  ],
  [
    { id: "orden-producto", label: "¿En qué orden se multiplican?", message: "Primero la de la función de fuera, evaluada en f(x₀), y después la de dentro." },
    { id: "sustituir", label: "¿Hace falta usar la cadena?", message: "Se puede sustituir y derivar, pero la cadena evita desarrollar la composición y funciona aunque no se conozca f entera." },
  ],
  [
    { id: "fy-no-cero", label: "¿Por qué Fy ≠ 0?", message: "Si Fy = 0, la curva puede tener tangente vertical o no ser una gráfica y = y(x) cerca del punto." },
    { id: "sin-despejar", label: "¿Para qué sirve si puedo despejar?", message: "Muchas veces no se puede despejar y; la fórmula da la derivada igual." },
  ],
  [
    { id: "dos-parametros", label: "¿Y si x e y dependen de dos variables?", message: "Se hace igual para cada una: ∂z/∂s = fx xs + fy ys, y lo mismo con t." },
    { id: "que-sustituir", label: "¿En qué punto evalúo fx y fy?", message: "En (x(t); y(t)): el punto del camino, no t." },
  ],
  [
    { id: "reto-derivada", label: "¿Cuánto vale (f ∘ r)′?", message: "∇f · r′ = (1; 1) · (1; 2t) = 1 + 2t." },
    { id: "reto-tangente", label: "¿Qué pasa donde vale 0?", message: "La velocidad es perpendicular al gradiente: el camino va tangente a la curva de nivel." },
  ],
];

export const V08_DOUBTS: Pages = [
  [
    { id: "necesaria", label: "¿Todo crítico es extremo?", message: "No: es una condición necesaria. Las sillas también tienen gradiente nulo." },
    { id: "sin-parciales", label: "¿Y si no existen las parciales?", message: "Ese punto también es candidato: hay que estudiarlo aparte." },
  ],
  [
    { id: "nombre", label: "¿Por qué se llama silla?", message: "Por la forma de la silla de montar: sube hacia delante y atrás y baja hacia los lados." },
    { id: "curvas", label: "¿Cómo se ve una silla en el mapa?", message: "Las curvas de nivel forman una X que pasa por el punto, con hipérbolas a los lados." },
  ],
  [
    { id: "delta2-negativo", label: "¿Por qué Δ₂ < 0 es silla?", message: "Porque la superficie se curva hacia arriba en unas direcciones y hacia abajo en otras." },
    { id: "delta1", label: "¿Por qué Δ₁ decide entre máximo y mínimo?", message: "Con Δ₂ > 0 todas las direcciones se curvan igual; fxx dice si hacia arriba o hacia abajo." },
  ],
  [
    { id: "sistema", label: "¿Cómo resuelvo el sistema?", message: "Despejando en la ecuación más sencilla o factorizando: cada factor nulo da un caso." },
    { id: "no-decide", label: "¿Qué hago si Δ₂ = 0?", message: "Se estudia el signo de f − f(x₀; y₀) cerca del punto, por ejemplo por rectas." },
  ],
  [
    { id: "reto-hessiano", label: "¿Cuánto vale el hessiano?", message: "fxx = 2, fyy = 2 y fxy = k: 2 · 2 − k²." },
    { id: "reto-cero", label: "¿Por qué k = 2 no vale?", message: "Con k = 2 el hessiano es 0 y el criterio no decide: f = (x + y)² tiene una recta de mínimos." },
  ],
];

export const V09_DOUBTS: Pages = [
  [
    { id: "cerrado", label: "¿Por qué hace falta que sea cerrado?", message: "Si falta el borde, el valor máximo puede estar justo en él y no alcanzarse nunca." },
    { id: "acotado", label: "¿Y acotado?", message: "Si el conjunto no está acotado, f puede crecer sin límite." },
  ],
  [
    { id: "clasificar", label: "¿Hay que clasificar el crítico?", message: "No: en extremos absolutos basta con evaluar y comparar." },
    { id: "fuera", label: "¿Y si el crítico cae fuera del conjunto?", message: "Se descarta: solo cuentan los puntos del conjunto." },
  ],
  [
    { id: "parametrizar", label: "¿Cómo parametrizo otros bordes?", message: "Un segmento, con una variable fija; una circunferencia, con el ángulo; o se usa Lagrange." },
    { id: "extremos-h", label: "¿Cómo busco los extremos de h?", message: "Derivando h, igualando a 0 y añadiendo los extremos del intervalo del parámetro." },
  ],
  [
    { id: "esquinas", label: "¿Por qué las esquinas?", message: "Porque en ellas el borde cambia de tramo y h no tiene por qué tener derivada nula." },
    { id: "empate", label: "¿Y si dos candidatos empatan?", message: "Los dos son máximos (o mínimos) absolutos: el valor es único, los puntos no." },
  ],
  [
    { id: "reto-borde", label: "¿Cuánto vale f en el borde?", message: "x² + y² = 4, así que f = 4 − x." },
    { id: "reto-grande", label: "¿Dónde es mayor 4 − x?", message: "Donde x es menor: en el punto más a la izquierda del disco." },
  ],
];

export const V10_DOUBTS: Pages = [
  [
    { id: "distinto-libre", label: "¿Por qué no sale el mínimo libre?", message: "Porque el origen no cumple x + y = 2: solo se comparan puntos de la restricción." },
    { id: "despejar", label: "¿Puedo despejar y de la condición?", message: "Sí, si es fácil: y = 2 − x deja una función de una variable. Lagrange sirve cuando no se puede." },
  ],
  [
    { id: "paralelos", label: "¿Por qué los gradientes son paralelos?", message: "Si no lo fueran, moverse por la restricción en algún sentido haría subir f y en el otro bajar." },
    { id: "lambda", label: "¿Qué significa λ?", message: "Cuánto cambia el valor óptimo de f si se relaja un poco la condición." },
  ],
  [
    { id: "evaluar", label: "¿Por qué basta evaluar?", message: "Porque en un compacto, por Weierstrass, el máximo y el mínimo existen y están entre los candidatos." },
    { id: "gradiente-g-nulo", label: "¿Y si ∇g = 0 en algún punto?", message: "El teorema no se aplica ahí: ese punto se añade como candidato aparte." },
  ],
  [
    { id: "dividir", label: "¿Por qué con cuidado al dividir?", message: "Si gx o gy son 0 en algún punto, al dividir se pierden soluciones; hay que estudiar ese caso aparte." },
    { id: "naturaleza", label: "¿Cómo decido si es máximo o mínimo?", message: "Comparando valores o por la forma del problema (una distancia mínima, un volumen máximo…)." },
  ],
  [
    { id: "reto-tangente", label: "¿Qué significa que solo la toque?", message: "Que la circunferencia y la recta tienen un único punto común: son tangentes." },
    { id: "reto-distancia", label: "¿Cómo se relaciona con la distancia?", message: "El radio de la circunferencia tangente es la distancia del origen a la recta, y c es su cuadrado." },
  ],
];
