import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 9 lecciones del Tema 1 (Modelos lineales), una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];
const r = String.raw;

export const P01_DOUBTS: Pages = [
  [
    {
      id: "variables-precisas",
      label: "¿Por qué hay que escribir con tanto detalle qué significa cada variable?",
      message: "Porque de esa frase salen las unidades de todas las restricciones: si no está clara, se mezclan kilos con unidades o semanas con días.",
      detail: ["En un examen, además, es lo primero que se corrige: «$x_{it}$ = unidades del producto $i$ fabricadas en la semana $t$» deja claros los dos índices."],
    },
    {
      id: "por-que-lineal",
      label: "¿Qué se gana con que todo sea lineal?",
      message: "Que el solver encuentra el óptimo exacto y rápido, aunque haya miles de variables.",
      detail: ["Con productos o cocientes de variables el problema deja de ser convexo y el solver puede quedarse en un óptimo local o tardar muchísimo."],
    },
  ],
  [
    {
      id: "stock-negativo",
      label: "¿Cómo obliga el balance de stock a servir toda la demanda?",
      message: r`Porque si se fabricara menos de lo que se vende, el stock $I_{it}$ saldría negativo, y se ha exigido $I_{it} \ge 0$.`,
      detail: [r`Si se permiten retrasos, se cambia por $I_{it} = I^+_{it} - I^-_{it}$: la parte negativa es lo que se queda a deber y se penaliza en el objetivo.`],
    },
    {
      id: "multiplicar-total",
      label: "¿Se puede multiplicar una desigualdad por $\\sum x_i$ sin cambiar el sentido?",
      message: "Sí, porque es positiva: son cantidades que se mezclan, y si se fabrica algo la suma es mayor que cero.",
      detail: [r`Al pasar todo a la izquierda queda $\sum h_i x_i - 3\sum x_i \ge 0$, que agrupando es $\sum (h_i - 3)\,x_i \ge 0$.`],
    },
  ],
  [
    {
      id: "cuantas-restricciones",
      label: "¿Cuántas restricciones explícitas salen de una implícita?",
      message: "Tantas como combinaciones de valores tengan los índices que van detrás, después de quitar las que no cumplen las condiciones.",
      detail: [r`«Para $i = 1, 2$» son dos. «Para $i = 1..3$, $j > i$» son las parejas (1, 2), (1, 3) y (2, 3): tres.`],
    },
  ],
  [
    {
      id: "orden-pasos",
      label: "¿Por qué se empieza por las variables y no por el objetivo?",
      message: "Porque el objetivo y las restricciones se escriben con ellas: sin saber qué decide el modelo no se puede escribir nada.",
    },
  ],
];

export const P02_DOUBTS: Pages = [
  [
    {
      id: "probar-origen",
      label: "¿Y si la recta pasa por el origen?",
      message: "Entonces se prueba cualquier otro punto que no esté en la recta, por ejemplo (1; 0).",
    },
    {
      id: "convexa",
      label: "¿Por qué la región factible es siempre convexa?",
      message: "Porque es la intersección de semiplanos, y cada semiplano es convexo: el segmento entre dos puntos buenos se queda dentro.",
    },
  ],
  [
    {
      id: "vector-perpendicular",
      label: "¿Por qué el vector (3; 2) es perpendicular a las rectas de nivel?",
      message: r`Porque al moverse a lo largo de una recta de nivel z no cambia: $3\,\Delta x + 2\,\Delta y = 0$, que es el producto escalar con (3; 2) igual a cero.`,
    },
    {
      id: "minimizar-sentido",
      label: "¿Qué cambia si se minimiza?",
      message: "Que la recta se empuja en sentido contrario al vector: el óptimo es el último vértice en el lado opuesto.",
    },
  ],
  [
    {
      id: "detectar-paralela",
      label: "¿Cómo se ve sin dibujo que el objetivo es paralelo a una restricción?",
      message: r`Comparando coeficientes: $2x + 2y$ y $x + y$ son proporcionales (2 : 2 = 1 : 1).`,
      detail: ["Si además esa restricción es una de las que se cortan en el óptimo, toda la arista empata."],
    },
  ],
  [
    {
      id: "precio-cero",
      label: "¿Por qué una restricción con holgura tiene precio sombra cero?",
      message: "Porque en el óptimo sobra de ese recurso: tener una unidad más no cambia el vértice ni el beneficio.",
    },
    {
      id: "rango-por-que",
      label: "¿Por qué el precio sombra deja de valer fuera del rango?",
      message: "Porque el óptimo pasa a otro vértice, formado por otras restricciones, y la cuenta cambia.",
    },
  ],
  [
    {
      id: "vertice-calcular",
      label: "¿Hay que calcular todos los vértices?",
      message: "No hace falta: con la recta de nivel se ve cuál es el último. Pero si el dibujo no lo deja claro, se evalúa z en los vértices candidatos y se elige el mejor.",
    },
  ],
  [
    {
      id: "reto-pista",
      label: "¿Por dónde empiezo?",
      message: "Mira hacia dónde apunta la flecha: el óptimo es la última esquina de la región en ese sentido.",
      detail: ["Con x + 2y, la flecha apunta más hacia arriba que en la explicación."],
    },
  ],
];

export const P03_DOUBTS: Pages = [
  [
    {
      id: "binaria-mochila",
      label: "¿Por qué la variable es binaria y no una cantidad?",
      message: "Porque de cada objeto solo hay uno: o se carga o no. Si hubiera varias unidades, sería entera.",
    },
  ],
  [
    {
      id: "asignacion-igual",
      label: "¿Por qué las restricciones de asignación son igualdades?",
      message: "Porque cada trabajador tiene que ir a una máquina y cada máquina necesita uno: ni más ni menos.",
    },
  ],
  [
    {
      id: "oferta-demanda",
      label: "¿Y si la oferta total es menor que la demanda?",
      message: "Entonces el modelo es infactible con ≥ en los clientes: hay que permitir demanda no servida (con una penalización) o comprar fuera.",
    },
  ],
  [
    {
      id: "cobertura-empaq",
      label: "¿Cómo distingo cobertura de empaquetamiento en un enunciado?",
      message: "Si pide «que no falte ninguna» y lo menos posible, es cobertura (≥ 1, minimizar). Si pide «que no se repita ninguna» y lo más posible, empaquetamiento (≤ 1, maximizar).",
    },
  ],
  [
    {
      id: "ly-derecha",
      label: "¿Por qué la restricción del largo lleva $L\\,y_j$ y no solo L?",
      message: "Para que un bloque que no se usa no pueda dar piezas: con $y_j = 0$ el largo disponible es cero.",
      detail: ["Así se ata la binaria a las piezas y el objetivo, que cuenta bloques usados, tiene sentido."],
    },
  ],
  [
    {
      id: "mezcla-modelos",
      label: "¿Y si el problema no encaja exactamente en ninguno?",
      message: "Se parte del más parecido y se añaden las restricciones que faltan: casi todos los de examen son un modelo clásico con una condición extra.",
    },
  ],
];

export const P04_DOUBTS: Pages = [
  [
    {
      id: "y-uno-sin-x",
      label: "¿Qué impide que y valga 1 aunque x sea 0?",
      message: "Nada en la restricción, pero el objetivo: si y tiene un coste, al minimizar el solver la pone a 0 siempre que x = 0.",
      detail: [r`Si no hay coste y hace falta que y = 1 obligue a producir, se añade $x \ge \varepsilon\,y$ (o $x \ge y$ si x es entera).`],
    },
  ],
  [
    {
      id: "m-grande",
      label: "¿Por qué no poner M = 1 000 000 y olvidarse?",
      message: "Porque el solver relaja las binarias mientras busca: con una M enorme, un y = 0,000 001 ya deja pasar todo, y la búsqueda se alarga mucho.",
    },
  ],
  [
    {
      id: "maximizar-abs",
      label: "¿Por qué no sirve para maximizar |x|?",
      message: "Porque al maximizar y, nada la frena por arriba: las restricciones solo la acotan por debajo.",
    },
  ],
  [
    {
      id: "max-max-binaria",
      label: "¿Por qué el máximo de un máximo necesita una binaria?",
      message: r`Porque hay que obligar a u a ser igual a una de las $x_j$, la mayor, y no se sabe cuál es: la binaria la elige.`,
      detail: [r`Con $u \le x_j + M\,(1 - y_j)$ y $\sum y_j = 1$, u queda por debajo de la elegida; al maximizar, el solver elige la mayor.`],
    },
  ],
  [
    {
      id: "producto-tres",
      label: "¿Por qué hacen falta las tres restricciones del producto de binarias?",
      message: "Las dos primeras impiden que z valga 1 si alguna es 0; la tercera obliga a que valga 1 si las dos son 1.",
    },
  ],
  [
    {
      id: "comprobar-casos",
      label: "¿Cómo sé que las restricciones están bien?",
      message: "Dando a cada binaria sus dos valores y mirando qué deja hacer a las demás variables: debe coincidir con la frase del enunciado.",
    },
  ],
];

export const P05_DOUBTS: Pages = [
  [
    {
      id: "no-convexa",
      label: "¿Por qué no basta con escribir las dos restricciones?",
      message: "Porque el modelo exige todas a la vez: «entre 3 y 6» y «menos de 2» juntas no tienen ningún punto en común.",
    },
  ],
  [
    {
      id: "k-igual",
      label: "¿Qué cambia con $\\sum y_i = k$ en vez de $\\ge k$?",
      message: "Que se exigen exactamente k; las otras quedan libres y pueden cumplirse o no, porque y = 0 no obliga a incumplirlas.",
    },
  ],
  [
    {
      id: "dos-sentidos",
      label: "¿Por qué la condición necesita dos restricciones y la consecuencia una?",
      message: r`La condición tiene que obligar a $\delta_1$ en los dos sentidos (si se cumple, 1; si no, 0). La consecuencia solo actúa cuando $\delta_2 = 1$.`,
    },
  ],
  [
    {
      id: "implica-menor",
      label: "¿Por qué «si A entonces B» es $a \\le b$?",
      message: "Porque prohíbe justo el caso malo: a = 1 con b = 0. Los otros tres (0 y 0, 0 y 1, 1 y 1) cumplen la desigualdad.",
    },
  ],
  [
    {
      id: "m-secuencia",
      label: "¿Qué M se pone en la secuenciación?",
      message: r`La suma de todas las duraciones, $\sum p_i$: ningún trabajo empieza más tarde que eso.`,
    },
  ],
  [
    {
      id: "signo-m",
      label: "¿Cuándo se suma M y cuándo se resta?",
      message: "En una ≤ se suma, para subir el límite; en una ≥ se resta, para bajarlo. En los dos casos la restricción deja de molestar.",
    },
  ],
];

export const P06_DOUBTS: Pages = [
  [
    {
      id: "sin-optimo",
      label: "¿Por qué no hay un único óptimo?",
      message: "Porque mejorar un objetivo empeora el otro: no se pueden comparar dos planes si cada uno gana en algo.",
    },
  ],
  [
    {
      id: "esquinas-otras",
      label: "¿Qué pasa con los puntos de las otras dos esquinas?",
      message: "Ni dominan a P4 ni están dominados: son mejores en un objetivo y peores en el otro. Con dominancia no se pueden ordenar.",
    },
  ],
  [
    {
      id: "debil-no-estricta",
      label: "¿Por qué P6 no es Pareto-óptimo si nadie lo supera en los dos?",
      message: "Porque P9 lo domina: le iguala en f₁ y es mejor en f₂. Para ser Pareto-óptimo basta con que nadie lo domine, y P9 sí lo hace.",
    },
  ],
  [
    {
      id: "borde-esquina",
      label: "¿Un punto en el borde de la esquina cuenta?",
      message: "Para la dominancia sí (igual en uno y mejor en el otro). Para la débil no: hace falta ser estrictamente mejor en los dos.",
    },
  ],
  [
    {
      id: "reto-trampa",
      label: "¿Cómo compruebo un punto que está a la misma altura que otro?",
      message: "Si otro punto tiene la misma f₂ y más f₁ (o la misma f₁ y menos f₂), lo domina: no es de la frontera, aunque sí débilmente.",
    },
  ],
];

export const P07_DOUBTS: Pages = [
  [
    {
      id: "meta-dura",
      label: "¿Cómo sé si una condición es dura o una meta?",
      message: "Por cómo la dice el enunciado: «no se puede», «como mucho hay» son duras; «les gustaría», «sería deseable» son metas.",
    },
  ],
  [
    {
      id: "las-dos-positivas",
      label: "¿Qué impide que n y p sean positivas a la vez?",
      message: "Que al minimizar la mala, el solver no gana nada subiendo las dos a la vez; en el óptimo, al menos una vale cero.",
    },
  ],
  [
    {
      id: "porcentaje-o-01",
      label: "¿Qué diferencia hay entre normalizar por porcentaje y 0–1?",
      message: "Por porcentaje se divide entre la meta; en la 0–1, entre la distancia entre el mejor y el peor valor que puede alcanzar cada meta en la región factible.",
      detail: ["Para la 0–1 hay que resolver antes un modelo por meta (mejor y peor valor), y con eso sale el divisor."],
    },
  ],
  [
    {
      id: "solo-mala",
      label: "¿Por qué no se minimizan todas las desviaciones?",
      message: "Porque pasarse de una meta «al menos 150» no es malo: minimizar también p frenaría planes mejores.",
    },
  ],
];

export const P08_DOUBTS: Pages = [
  [
    {
      id: "sep-datos",
      label: "¿Por qué los datos van aparte del modelo?",
      message: "Para poder resolver el mismo modelo con otros datos sin tocarlo: cambian los productos, no las ecuaciones.",
    },
  ],
  [
    {
      id: "coste-reducido",
      label: "¿Qué significa un coste reducido de −5 en una variable que vale 0?",
      message: "Que por cada unidad que se obligue a fabricar de ese producto, el objetivo bajaría 5 (si se maximiza). Por eso el óptimo no la usa.",
    },
  ],
  [
    {
      id: "nu-b",
      label: "¿Qué significan NU y B en la columna St?",
      message: "NU: la restricción está en su límite superior (saturada). B: es básica, con holgura, y su precio sombra es cero.",
    },
  ],
  [
    {
      id: "fuera-rango",
      label: "¿Y si el cambio se sale del rango?",
      message: "Entonces el precio sombra cambia en algún punto del camino y la cuenta lineal deja de valer: hay que volver a resolver.",
    },
  ],
];

export const P09_DOUBTS: Pages = [
  [
    {
      id: "las-dos-positivas",
      label: "¿Y si salen x⁺ y x⁻ positivas a la vez?",
      message: "Representan el mismo x, solo que con las dos infladas. Si el objetivo las castiga, el solver deja siempre una a cero; si no, da igual cuál salga.",
    },
    {
      id: "por-que-k",
      label: "¿Para qué sirve la k común?",
      message: "Para no duplicar todas las variables libres: con una sola k se añade una variable en lugar de una por cada libre.",
    },
  ],
  [
    {
      id: "no-separable",
      label: "¿Y si la función no es separable?",
      message: "Entonces este truco no basta: un término como x·y depende de dos variables a la vez. Con binarias hay casos que se arreglan; si no, hace falta un solver no lineal.",
    },
    {
      id: "cuantos-tramos",
      label: "¿Cuántos tramos se ponen?",
      message: "Los justos para que el error sea aceptable donde de verdad puede caer x. Cada tramo añade una variable y una binaria.",
    },
  ],
  [
    {
      id: "por-que-b-delta",
      label: "¿Por qué b va multiplicada por δ?",
      message: "Porque la ordenada de un tramo solo debe sumarse si x cae en él. Con δ = 0 ese tramo no aporta nada al coste.",
    },
    {
      id: "frontera",
      label: "¿Y si x cae justo en un corte?",
      message: "Vale cualquiera de los dos tramos que lo comparten: las dos rectas pasan por ese punto y dan el mismo coste.",
    },
  ],
  [
    {
      id: "convexa",
      label: "¿Qué es una función convexa?",
      message: "Una cuyas pendientes van subiendo: la curva queda por debajo de sus cuerdas. Minimizarla con trozos en orden funciona sin binarias.",
    },
  ],
  [
    {
      id: "donde-numeros",
      label: "¿Dónde están los problemas con números?",
      message: "En los ejercicios del tema: allí se plantean modelos de examen paso a paso.",
    },
  ],
  [
    {
      id: "como-se-cambia-tramo",
      label: "¿Cómo cambio δ y las cantidades?",
      message: "Pulsa el recuadro de cada δ para pasarla de 0 a 1. Las cantidades se cambian con «−» y «+», de 10 en 10.",
    },
    {
      id: "pista-tramo",
      label: "¿En qué tramo cae 110?",
      message: "Mira los cortes: 80; 100; 120; 140. El 110 está entre 100 y 120, que es el segundo tramo.",
    },
  ],
];
