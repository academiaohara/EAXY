import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 12 lecciones del Tema 1 de Cálculo, una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];
const r = String.raw;

export const L01_DOUBTS: Pages = [
  [
    {
      id: "abs-negativo",
      label: "¿Por qué $|x| = -x$ si $x$ es negativo? ¿No sale negativo?",
      message: "No: si x es negativo, −x es positivo. Por ejemplo, |−3| = −(−3) = 3.",
      detail: ["El signo menos de la definición está para cambiar el signo de los negativos, no para hacer negativo el resultado."],
    },
    {
      id: "entorno-abierto",
      label: "¿Por qué el entorno es abierto y no cerrado?",
      message: "Porque la desigualdad es estricta: |x − a| < r deja fuera los puntos a distancia exactamente r.",
      detail: [r`Con $\le$ saldría el intervalo cerrado $[a - r;\ a + r]$. Se usa el abierto porque así cada punto del entorno tiene, a su vez, un entorno dentro.`],
    },
  ],
  [
    {
      id: "adherente-acumulacion",
      label: "¿Qué diferencia hay entre adherente y de acumulación?",
      message: "Un punto aislado de A es adherente (su entorno toca A en él mismo) pero no de acumulación.",
      detail: [r`En $B = \{1, \tfrac12, \tfrac13, \dots\}$ el 1 es adherente pero no de acumulación: un entorno pequeño de 1 no tiene otros puntos de B.`],
    },
    {
      id: "ni-abierto-ni-cerrado",
      label: "¿Un conjunto puede no ser ni abierto ni cerrado?",
      message: "Sí: abierto y cerrado no son contrarios. B no es abierto (no tiene interiores) ni cerrado (le falta el 0, que es adherente).",
      detail: [r`También hay conjuntos que son las dos cosas a la vez: $\mathbb{R}$ y el vacío.`],
    },
  ],
  [
    {
      id: "por-que-funciona",
      label: "¿Por qué con dos pasos queda probado para infinitos números?",
      message: "Porque el paso de inducción encadena los casos: de 1 se pasa a 2, de 2 a 3, y así se llega a cualquier n.",
      detail: ["Es como una fila de fichas de dominó: la primera cae y cada una tira la siguiente, así que caen todas."],
    },
    {
      id: "hipotesis",
      label: "¿No es trampa suponer que P(n) es cierta?",
      message: "No, porque no se supone para todos los n: se demuestra que, si vale para uno, vale para el siguiente.",
      detail: ["Lo que se prueba es una implicación, P(n) ⟹ P(n + 1). Junto con el caso base, eso basta."],
    },
  ],
  [
    {
      id: "dos-trozos",
      label: "¿Por qué con «mayor que» salen dos intervalos?",
      message: "Porque estar a más de r de c se puede por la izquierda o por la derecha.",
      detail: [r`$|y| > r$ quiere decir $y < -r$ o $y > r$: son dos semirrectas, y la solución es su unión.`],
    },
    {
      id: "dividir-negativo",
      label: "¿Por qué cambia el sentido al dividir entre un negativo?",
      message: "Porque multiplicar por un negativo da la vuelta al orden: 2 < 3, pero −2 > −3.",
    },
  ],
  [
    {
      id: "radio-maximo",
      label: "¿Por qué el radio máximo es 1 y no 2?",
      message: "Porque el entorno crece igual a los dos lados y el extremo más cercano a 2 es el 1, a distancia 1.",
      detail: ["Por la derecha cabría hasta r = 2, pero por la izquierda se saldría antes."],
    },
    {
      id: "interior",
      label: "¿Qué tiene que ver esto con los puntos interiores?",
      message: "Que 2 es interior de (1; 4): hay un entorno suyo dentro. Aquí buscas el mayor de ellos.",
    },
  ],
];

export const L02_DOUBTS: Pages = [
  [
    {
      id: "dominio-que-mirar",
      label: "¿Qué tengo que mirar para sacar el dominio?",
      message: "Tres cosas: denominadores que se anulan, raíces de índice par y logaritmos.",
      detail: [r`Se quitan los ceros del denominador, se pide radicando $\ge 0$ en las raíces pares y argumento $> 0$ en los logaritmos. Lo demás (polinomios, exponenciales, seno, coseno) existe siempre.`],
    },
    {
      id: "imagen-como",
      label: "¿Cómo se calcula la imagen sin dibujar?",
      message: "Despejando x en y = f(x): la imagen son los y para los que sale algún x del dominio.",
      detail: ["Otra forma: con la monotonía y los límites en los bordes del dominio se ve qué valores recorre."],
    },
  ],
  [
    {
      id: "ni-par-ni-impar",
      label: "¿Una función puede no ser ni par ni impar?",
      message: "Sí, la mayoría: x² + x no cumple ninguna de las dos igualdades.",
      detail: ["Para descartarlo basta un ejemplo: f(1) = 2 y f(−1) = 0, que no es ni 2 ni −2."],
    },
    {
      id: "periodo-minimo",
      label: "¿Por qué el periodo del seno es 2π y no 4π?",
      message: "4π también cumple f(x + T) = f(x), pero se llama periodo al menor T positivo.",
    },
  ],
  [
    {
      id: "monotona-inyectiva",
      label: "¿Toda función estrictamente creciente es inyectiva?",
      message: "Sí: si x₁ < x₂, entonces f(x₁) < f(x₂), así que nunca dan la misma imagen.",
      detail: ["Es la forma más rápida de probar que tiene inversa: con el signo de la derivada."],
    },
    {
      id: "inversa-no-es-1-entre",
      label: "¿$f^{-1}$ es lo mismo que $1/f$?",
      message: "No. f⁻¹ deshace f; 1/f es el inverso del valor. Por ejemplo, la inversa de eˣ es ln x, no e⁻ˣ.",
    },
  ],
  [
    {
      id: "despejar-no-se-puede",
      label: "¿Y si no se puede despejar x?",
      message: "Entonces la inversa existe (si f es inyectiva) pero no tiene fórmula elemental.",
      detail: ["Aún se puede calcular su derivada en un punto con 1/f′(x₀), como se ve en la lección de reglas de derivación."],
    },
    {
      id: "cambiar-nombre",
      label: "¿Por qué al final se cambia y por x?",
      message: "Solo por costumbre: se escriben todas las funciones con la variable x, para poder dibujarlas en los mismos ejes.",
    },
  ],
  [
    {
      id: "vertice",
      label: "¿Por qué el tramo empieza justo en el vértice?",
      message: "Porque a cada lado del vértice la parábola es monótona; si el tramo lo contiene, baja y sube.",
    },
    {
      id: "otra-rama",
      label: "¿Valdría también el tramo de la izquierda?",
      message: "Sí: en (−∞; 1] también es inyectiva. Ahí la inversa sería 1 − √y, la otra rama.",
    },
  ],
];

export const L03_DOUBTS: Pages = [
  [
    {
      id: "por-que-e",
      label: "¿Por qué se usa la base e y no 10?",
      message: "Porque eˣ es la única exponencial que es su propia derivada: las cuentas salen sin constantes.",
      detail: [r`Con otra base aparece un $\ln a$: $(a^x)' = a^x \ln a$.`],
    },
    {
      id: "ln-negativo",
      label: "¿Por qué no existe el logaritmo de un número negativo?",
      message: "Porque eˣ siempre es positiva: no hay ningún x con eˣ = −2.",
    },
  ],
  [
    {
      id: "arcsen-de-sen",
      label: "¿Por qué arcsen(sen x) no da siempre x?",
      message: "Porque el arcoseno siempre devuelve un ángulo de [−π/2; π/2]. Si x está fuera, devuelve otro ángulo con el mismo seno.",
      detail: [r`Por ejemplo, $\operatorname{arcsen}(\operatorname{sen}\pi) = \operatorname{arcsen} 0 = 0 \ne \pi$.`],
    },
    {
      id: "asintotas-arctg",
      label: "¿De dónde salen las asíntotas de la arcotangente?",
      message: "Son las asíntotas verticales de la tangente (x = ±π/2) reflejadas en y = x.",
    },
  ],
  [
    {
      id: "nombre-hiperbolico",
      label: "¿Por qué se llaman hiperbólicas?",
      message: "Porque el punto (cosh t; senh t) recorre la hipérbola x² − y² = 1, igual que (cos t; sen t) recorre la circunferencia.",
    },
    {
      id: "cosh-minimo",
      label: "¿Por qué el mínimo de cosh x es 1?",
      message: "Porque es la media de eˣ y e⁻ˣ, cuyo producto es 1; la media de dos positivos de producto 1 es al menos 1.",
      detail: [r`Se alcanza en $x = 0$, donde $\cosh 0 = \frac{1 + 1}{2} = 1$.`],
    },
  ],
  [
    {
      id: "raiz-negativa",
      label: "¿Por qué se descarta la raíz con el signo menos?",
      message: "Porque y − √(y² + 1) es siempre negativo y t = eˣ tiene que ser positivo.",
    },
    {
      id: "multiplicar-ex",
      label: "¿Por qué se multiplica por $e^x$?",
      message: "Para que e⁻ˣ pase a ser 1 y todo quede en potencias de eˣ: así sale una ecuación de segundo grado.",
    },
  ],
  [
    {
      id: "por-que-0-pi",
      label: "¿Por qué no vale la ventana [π; 2π]?",
      message: "En [π; 2π] el coseno también es inyectivo (sube de −1 a 1), pero no contiene x = 1.",
    },
    {
      id: "rango",
      label: "¿Qué imagen tiene el coseno en esa ventana?",
      message: "Todo [−1; 1]: por eso el arcocoseno está definido en [−1; 1] y devuelve ángulos de [0; π].",
    },
  ],
];

export const L04_DOUBTS: Pages = [
  [
    {
      id: "simplificar",
      label: "¿Por qué se puede tachar $(x - 1)$ si en $x = 1$ vale 0?",
      message: "Porque el límite nunca mira x = 1: solo los x cercanos, y ahí x − 1 ≠ 0.",
    },
    {
      id: "limite-vs-valor",
      label: "¿El límite es el valor de la función en el punto?",
      message: "No tiene por qué: el límite habla de los alrededores. Coinciden justo cuando la función es continua.",
    },
  ],
  [
    {
      id: "orden-cuantificadores",
      label: "¿Por qué primero se da ε y luego se busca δ?",
      message: "Porque δ depende de ε: el reto es «dame cualquier tolerancia y te encuentro un entorno que la cumple».",
    },
    {
      id: "cero-menor",
      label: "¿Para qué está el $0 <$ en $0 < |x - x_0| < \\delta$?",
      message: "Para excluir x = x₀: el valor de f en el propio punto no cuenta para el límite.",
    },
  ],
  [
    {
      id: "sin-limite",
      label: "Si los laterales son distintos, ¿el límite qué vale?",
      message: "No existe. Se dice que hay salto y se dan los dos laterales por separado.",
    },
    {
      id: "infinito-no-numero",
      label: "Si el límite es +∞, ¿existe?",
      message: "Como número real, no. Se dice que el límite es +∞ porque f supera cualquier valor M que se fije.",
    },
  ],
  [
    {
      id: "delta-mas-pequeno",
      label: "¿Vale cualquier δ más pequeño?",
      message: "Sí: si un δ funciona, todos los menores también, porque el entorno queda dentro.",
    },
    {
      id: "no-lineal",
      label: "¿Y si la función no es una recta?",
      message: "Se acota el factor que sobra cerca de x₀ (por ejemplo, tomando δ ≤ 1 primero) y se toma el mínimo de los δ.",
      detail: [r`Con $x^2$ en 1: $|x^2 - 1| = |x - 1|\,|x + 1|$, y si $|x - 1| < 1$ entonces $|x + 1| < 3$; vale $\delta = \min\{1, \varepsilon/3\}$.`],
    },
  ],
  [
    {
      id: "lado-estricto",
      label: "¿Por qué manda el lado derecho?",
      message: "Porque x² crece más deprisa a la derecha de 1: sale antes de la banda por arriba que por abajo.",
      detail: [r`Por arriba hace falta $(1 + \delta)^2 \le 1{,}5$, es decir, $\delta \le 0{,}22$; por abajo bastaría $\delta \le 0{,}29$.`],
    },
    {
      id: "varios-delta",
      label: "¿Hay un único δ correcto?",
      message: "No: cualquier δ entre 0 y unos 0,22 funciona. La definición solo pide que exista uno.",
    },
  ],
];

export const L05_DOUBTS: Pages = [
  [
    {
      id: "uno-infinito",
      label: "¿Por qué $1^{\\infty}$ es indeterminado si 1 elevado a algo es 1?",
      message: "Porque la base no es 1, solo se acerca a 1; y el exponente crece a la vez. Puede salir cualquier cosa.",
      detail: [r`$(1 + 1/x)^x \to e$, pero $(1 + 1/x^2)^x \to 1$ y $(1 + 1/x)^{x^2} \to +\infty$.`],
    },
    {
      id: "no-indeterminado",
      label: "¿$\\frac{1}{0}$ es una indeterminación?",
      message: "No: es un límite infinito. Solo hay que mirar el signo por cada lado para saber si es +∞ o −∞.",
    },
  ],
  [
    {
      id: "suma-no",
      label: "¿Por qué no se puede sustituir en una suma?",
      message: "Porque los términos principales se pueden cancelar y lo que decide el límite está en el siguiente orden.",
      detail: [r`En $\frac{\operatorname{sen} x - x}{x^3}$, cambiar $\operatorname{sen} x$ por $x$ da 0, pero el límite es $-\tfrac{1}{6}$. Hace falta Taylor.`],
    },
    {
      id: "argumento",
      label: "¿Vale $\\operatorname{sen}(3x) \\sim 3x$?",
      message: "Sí: lo que importa es que el argumento, 3x, tienda a 0. Vale con cualquier u(x) → 0.",
    },
  ],
  [
    {
      id: "de-donde-formula",
      label: "¿De dónde sale la fórmula $e^{\\lim g(f-1)}$?",
      message: "De escribir f^g = e^(g·ln f) y usar ln f ∼ f − 1, porque f → 1.",
    },
    {
      id: "e-valor",
      label: "¿Cuánto vale e?",
      message: "Aproximadamente 2,71828. Es irracional: no se escribe con un número finito de decimales.",
    },
  ],
  [
    {
      id: "sobra-un-factor",
      label: "¿Qué hago con los factores que no tienden a 0?",
      message: "Se dejan como están y se sustituye su límite: un cos x en el numerador cuenta como 1.",
    },
    {
      id: "cual-elegir",
      label: "¿Cuándo uso equivalencias y cuándo L'Hôpital?",
      message: "Equivalencias si todo son productos y cocientes: es más rápido. L'Hôpital o Taylor si hay sumas que se cancelan.",
    },
  ],
  [
    {
      id: "por-que-un-medio",
      label: "¿Por qué sale justo 1/2?",
      message: "Porque cos x ≈ 1 − x²/2 cerca de 0 (Taylor), así que 1 − cos x ≈ x²/2.",
    },
    {
      id: "lejos",
      label: "¿Por qué lejos de 0 las curvas se separan?",
      message: "Porque la equivalencia solo dice algo cerca de 0. Lejos, 1 − cos x se queda entre 0 y 2 y la parábola crece sin parar.",
    },
  ],
];

export const L06_DOUBTS: Pages = [
  [
    {
      id: "tres-condiciones",
      label: "¿Por qué hacen falta tres condiciones?",
      message: "Porque puede fallar cualquiera: que no exista el límite, que no exista f(x₀) o que existan y sean distintos.",
    },
    {
      id: "evitable-arreglar",
      label: "¿Cómo se «evita» una discontinuidad evitable?",
      message: "Redefiniendo f en ese punto con el valor del límite. El resto de la función no cambia.",
    },
  ],
  [
    {
      id: "unica",
      label: "¿Cómo pruebo que la raíz es única?",
      message: "Con Bolzano tienes al menos una. Si además f′ > 0 (o < 0) en el intervalo, f es estrictamente monótona y no puede cortar dos veces.",
    },
    {
      id: "sin-continuidad",
      label: "¿Qué pasa si f no es continua?",
      message: "Puede saltar de negativa a positiva sin pasar por 0, como 1/x en [−1; 1].",
    },
  ],
  [
    {
      id: "abierto",
      label: "¿Por qué falla en un intervalo abierto?",
      message: "Porque el candidato a máximo puede ser el borde, que no está: x en (0; 1) se acerca a 1 pero nunca lo alcanza.",
    },
    {
      id: "como-encontrarlos",
      label: "¿Weierstrass dice dónde están el máximo y el mínimo?",
      message: "No, solo que existen. Para encontrarlos se usan las derivadas, como en la lección de extremos.",
    },
  ],
  [
    {
      id: "por-que-solo-x0",
      label: "¿Por qué solo hay que mirar el punto donde cambia la fórmula?",
      message: "Porque a cada lado la función es elemental, y las elementales son continuas en su dominio.",
    },
    {
      id: "derecha-valor",
      label: "¿Por qué por la derecha basta con sustituir?",
      message: "Porque la fórmula de la derecha vale también en x₀ y es continua: su límite es su valor.",
    },
  ],
  [
    {
      id: "limite-izquierda",
      label: "¿Cómo sale que el trozo de la izquierda llega a 1/2?",
      message: "Con el infinitésimo equivalente 1 − cos x ∼ x²/2: el cociente queda (x²/2)/x² = 1/2.",
    },
    {
      id: "hueco",
      label: "¿Por qué el trozo izquierdo acaba en un punto hueco?",
      message: "Porque en x = 0 vale la otra fórmula. El hueco marca a qué altura llega la curva por la izquierda.",
    },
  ],
];

export const L07_DOUBTS: Pages = [
  [
    {
      id: "h-negativo",
      label: "¿h puede ser negativo?",
      message: "Sí: h → 0 por los dos lados. Con h negativo la secante va al punto de la izquierda.",
    },
    {
      id: "otra-forma",
      label: "¿Es lo mismo que el límite con $x \\to x_0$?",
      message: "Sí: con x = x₀ + h el cociente queda (f(x) − f(x₀))/(x − x₀). Son dos formas de escribir el mismo límite.",
    },
  ],
  [
    {
      id: "derivar-trozos",
      label: "¿Puedo derivar cada trozo y comparar en el punto?",
      message: "Sí, si f es continua en x₀ y cada trozo es derivable cerca. Si no es continua, ese atajo engaña.",
    },
    {
      id: "pico-continuo",
      label: "¿Un pico es una discontinuidad?",
      message: "No: |x| es continua en 0. Lo que falla es la derivada, porque las pendientes no coinciden.",
    },
  ],
  [
    {
      id: "tangente-vertical",
      label: "¿Por qué ∛(x²) no es derivable si la curva es suave?",
      message: "Porque en 0 la tangente es vertical: el cociente incremental tiende a infinito, no a un número.",
      detail: [r`$\frac{\sqrt[3]{h^2}}{h} = \frac{1}{\sqrt[3]{h}} \to \pm\infty$.`],
    },
    {
      id: "contrarreciproco",
      label: "¿Entonces si no es continua, no es derivable?",
      message: "Exacto: es el contrarrecíproco del teorema. Es la forma más rápida de descartar una derivada.",
    },
  ],
  [
    {
      id: "orden",
      label: "¿Por qué primero la continuidad?",
      message: "Porque si no es continua ya no es derivable y las derivadas laterales de las fórmulas no sirven.",
    },
    {
      id: "dos-ecuaciones",
      label: "¿Por qué salen dos ecuaciones con dos parámetros?",
      message: "Una por la continuidad (misma altura) y otra por la derivabilidad (misma pendiente).",
    },
  ],
  [
    {
      id: "es-la-tangente",
      label: "¿Por qué la recta acaba siendo la tangente?",
      message: "Porque pasa por (1; 1) con la pendiente de x² en 1: eso es justo la recta tangente.",
    },
    {
      id: "solo-continua",
      label: "Si solo coincide la altura, ¿qué pasa?",
      message: "La función es continua pero hace pico en 1: las derivadas laterales son distintas.",
    },
  ],
];

export const L08_DOUBTS: Pages = [
  [
    {
      id: "evaluar-fuera",
      label: "¿Por qué $g'$ se evalúa en $f(x)$?",
      message: "Porque g recibe u = f(x), no x: su ritmo de cambio se mide donde está u.",
      detail: [r`Con $\operatorname{sen}(x^2)$: $g = \operatorname{sen}$, $f = x^2$, así que la derivada es $\cos(x^2)\cdot 2x$, no $\cos x \cdot 2x$.`],
    },
    {
      id: "varias-capas",
      label: "¿Y si hay tres funciones una dentro de otra?",
      message: "Se aplica la regla dos veces: se multiplican las tres derivadas, cada una evaluada en lo que tiene dentro.",
    },
  ],
  [
    {
      id: "arctg-deduccion",
      label: "¿Cómo sale la derivada de la arcotangente?",
      message: "Con y = arctg x es x = tg y, cuya derivada es 1 + tg² y = 1 + x². La inversa: 1/(1 + x²).",
    },
    {
      id: "derivada-cero",
      label: "¿Qué pasa si $f'(x_0) = 0$?",
      message: "La tangente de f es horizontal y la de la inversa es vertical: f⁻¹ no es derivable en y₀.",
    },
  ],
  [
    {
      id: "dy-delta",
      label: "¿Qué diferencia hay entre dy y Δy?",
      message: "Δy es lo que cambia de verdad la función; dy, lo que cambia la tangente. Para dx pequeño casi coinciden.",
    },
    {
      id: "uso",
      label: "¿Para qué sirve la diferencial?",
      message: "Para estimar cambios pequeños y propagar errores de medida: si x tiene un error dx, f(x) tiene un error de unos f′(x)·dx.",
    },
  ],
  [
    {
      id: "encontrar-x0",
      label: "¿Cómo encuentro $x_0$ si no puedo despejar?",
      message: "En los ejercicios suele salir a ojo: se prueban valores sencillos (0, 1, −1) hasta que f(x₀) = y₀.",
    },
    {
      id: "no-hace-falta",
      label: "¿No hace falta la fórmula de la inversa?",
      message: "No: la derivada en un punto solo pide f′ en el punto correspondiente.",
    },
  ],
  [
    {
      id: "por-que-un-cuarto",
      label: "¿Por qué la pendiente es 1/4?",
      message: "Porque f(1) = 2 y f′(1) = 3·1² + 1 = 4; la inversa en 2 tiene pendiente 1/4.",
    },
    {
      id: "simetrica",
      label: "¿Qué tiene que ver con la tangente de f?",
      message: "Son simétricas respecto a y = x: la de f en (1; 2) tiene pendiente 4 y la reflejada, 1/4.",
    },
  ],
];

export const L09_DOUBTS: Pages = [
  [
    {
      id: "hipotesis-rolle",
      label: "¿Qué pasa si f no es derivable en un punto?",
      message: "Rolle puede fallar: |x| en [−1; 1] cumple f(−1) = f(1) y su derivada nunca vale 0.",
    },
    {
      id: "raices",
      label: "¿Cómo se usa Rolle para contar raíces?",
      message: "Si f tuviera dos raíces, entre ellas f′ se anularía. Si f′ no se anula nunca, f tiene a lo sumo una raíz.",
    },
  ],
  [
    {
      id: "fisica",
      label: "¿Qué significa en un movimiento?",
      message: "Que si la velocidad media de un viaje es 80 km/h, en algún instante el velocímetro marcó exactamente 80.",
    },
    {
      id: "c-unico",
      label: "¿El punto c es único?",
      message: "No tiene por qué: el teorema asegura al menos uno, puede haber varios.",
    },
  ],
  [
    {
      id: "no-cociente",
      label: "¿Por qué no se deriva el cociente entero?",
      message: "Porque la regla compara las velocidades del numerador y del denominador; la derivada del cociente es otra cosa.",
    },
    {
      id: "repetir",
      label: "¿Se puede aplicar varias veces?",
      message: "Sí, mientras siga saliendo 0/0 o ∞/∞. Hay que comprobarlo en cada paso.",
    },
  ],
  [
    {
      id: "varias-soluciones",
      label: "¿Y si la ecuación da dos soluciones?",
      message: "Se queda la que esté en el intervalo abierto (a; b). Si están las dos, valen las dos.",
    },
    {
      id: "trozos",
      label: "¿Por qué miro sobre todo los puntos de unión?",
      message: "Porque cada fórmula por separado suele ser elemental: los problemas aparecen donde cambia la fórmula.",
    },
  ],
  [
    {
      id: "pendiente-4",
      label: "¿Por qué la secante tiene pendiente 4?",
      message: "Porque sube de f(0) = 0 a f(2) = 8 en 2 unidades: 8/2 = 4.",
    },
    {
      id: "despejar-c",
      label: "¿Cómo sale 2/√3?",
      message: "De 3c² = 4: c² = 4/3 y c = 2/√3 ≈ 1,15 (la raíz negativa cae fuera de (0; 2)).",
    },
  ],
];

export const L10_DOUBTS: Pages = [
  [
    {
      id: "factorial",
      label: "¿Por qué se divide entre $k!$?",
      message: "Para que la derivada k-ésima del polinomio en x₀ coincida con la de f: al derivar k veces (x − x₀)ᵏ sale k!.",
    },
    {
      id: "grado-mayor",
      label: "¿Más grado siempre aproxima mejor?",
      message: "Cerca de x₀, sí. Lejos depende de la función; con eˣ, seno y coseno mejora en todas partes.",
    },
  ],
  [
    {
      id: "c-desconocido",
      label: "¿Cómo uso el resto si no conozco c?",
      message: "No se calcula: se acota. Se toma el peor caso de |f⁽ⁿ⁺¹⁾| entre x₀ y x.",
    },
    {
      id: "parecido",
      label: "¿Por qué el resto se parece a un término más?",
      message: "Es el término n + 1 del polinomio, pero con la derivada evaluada en c en vez de en x₀. Así el error es exacto.",
    },
  ],
  [
    {
      id: "cuantos-terminos",
      label: "¿Hasta qué orden desarrollo en un límite?",
      message: "Hasta el primer término que no se cancela en el numerador o en el denominador.",
    },
    {
      id: "componer",
      label: "¿Puedo sacar el desarrollo de $e^{x^2}$ del de $e^x$?",
      message: "Sí: se sustituye x por x² en el de eˣ. Es mucho más rápido que derivar.",
    },
  ],
  [
    {
      id: "cota-por-arriba",
      label: "¿Por qué acotar por arriba la derivada?",
      message: "Porque se quiere un error máximo: si |f⁽ⁿ⁺¹⁾| ≤ K, el error no puede pasar de esa cota.",
    },
    {
      id: "decimales",
      label: "¿Cuántas cifras del resultado son buenas?",
      message: "Las que no cambia el error: con error < 0,001, las tres primeras decimales son fiables (salvo arrastre).",
    },
  ],
  [
    {
      id: "e-menor-3",
      label: "¿Por qué la cota usa 3 en vez de e?",
      message: "Porque la derivada de eˣ en un c entre 0 y 1 vale e^c < e < 3. Se toma 3 para no usar el número que se busca.",
    },
    {
      id: "menor-grado",
      label: "¿Por qué el menor grado?",
      message: "Porque cada grado más es más trabajo. Con grado 6 ya se asegura el error; con 5, aún no.",
    },
  ],
];

export const L11_DOUBTS: Pages = [
  [
    {
      id: "puntos-criticos",
      label: "¿Por qué también los puntos donde no existe $f'$?",
      message: "Porque ahí la derivada también puede cambiar de signo: |x| pasa de decreciente a creciente en 0.",
    },
    {
      id: "fuera-dominio",
      label: "¿Los puntos fuera del dominio cuentan?",
      message: "Sí para trocear (por ejemplo, x = 0 en 1/x), aunque ahí no haya extremo.",
    },
  ],
  [
    {
      id: "f2-cero",
      label: "¿Y si la segunda derivada también es 0?",
      message: "El criterio no decide. Se vuelve al signo de f′ a cada lado o se mira la primera derivada que no se anula.",
    },
    {
      id: "x3",
      label: "¿Por qué x³ no tiene extremo en 0 si f′(0) = 0?",
      message: "Porque f′ = 3x² es positiva a los dos lados: la función sigue creciendo.",
    },
  ],
  [
    {
      id: "extremos-intervalo",
      label: "¿Por qué en a y b no se anula la derivada?",
      message: "Porque solo se mira un lado: la función puede seguir creciendo justo cuando se acaba el intervalo.",
    },
    {
      id: "comparar",
      label: "¿Hace falta el criterio de la segunda derivada aquí?",
      message: "No: con una lista corta de candidatos basta evaluarlos todos y comparar.",
    },
  ],
  [
    {
      id: "dominio-fisico",
      label: "¿Por qué hay que poner el dominio?",
      message: "Porque las medidas no pueden ser negativas ni pasar de un tope: el máximo puede estar en el borde.",
    },
    {
      id: "comprobar",
      label: "¿Siempre hay que comprobar que es máximo?",
      message: "Sí: F′ = 0 también se cumple en los mínimos y en los puntos de inflexión con tangente horizontal.",
    },
  ],
  [
    {
      id: "por-que-cubo",
      label: "¿Por qué la altura cuenta al cubo?",
      message: "Es un dato del enunciado (sale de la resistencia de materiales): una viga de canto aguanta mucho más que tumbada.",
    },
    {
      id: "derivada-viga",
      label: "¿Cómo sale b = 8?",
      message: "Con h² = 256 − b², R = b(256 − b²)^(3/2). Al derivar e igualar a 0 sale 256 − 4b² = 0, b = 8.",
    },
  ],
];

export const L12_DOUBTS: Pages = [
  [
    {
      id: "nombres",
      label: "¿Cóncava es ∩ o ∪?",
      message: "Depende del libro. Aquí, convexa es con f″ ≥ 0 (forma de ∪) y cóncava con f″ ≤ 0 (forma de ∩).",
    },
    {
      id: "f2-cero-no-inflexion",
      label: "¿Si $f''(x_0) = 0$ hay inflexión?",
      message: "No siempre: x⁴ tiene f″(0) = 0 y es convexa a los dos lados. Hace falta que f″ cambie de signo.",
    },
  ],
  [
    {
      id: "horizontal-y-oblicua",
      label: "¿Puede haber horizontal y oblicua por el mismo lado?",
      message: "No: por cada lado la recta asíntota, si existe, es única. Sí puede haber una horizontal por un lado y una oblicua por el otro.",
    },
    {
      id: "cortar-asintota",
      label: "¿La gráfica puede cortar a la asíntota?",
      message: "A una horizontal u oblicua, sí, incluso infinitas veces. A una vertical, no.",
    },
  ],
  [
    {
      id: "orden-pasos",
      label: "¿Hay que seguir siempre este orden?",
      message: "Es el más cómodo: el dominio y las asíntotas dicen qué pasa en los bordes, y las derivadas, qué pasa dentro.",
    },
    {
      id: "e-menos-x",
      label: "¿Por qué y = 0 solo por la derecha?",
      message: "Porque x·e⁻ˣ → 0 cuando x → +∞, pero cuando x → −∞ se va a −∞.",
    },
  ],
  [
    {
      id: "division",
      label: "¿Cómo sale con la división de polinomios?",
      message: "Si el grado del numerador es uno más que el del denominador, el cociente de la división es la asíntota.",
      detail: [r`$\frac{x^2 + 1}{x - 1} = x + 1 + \frac{2}{x - 1}$, y la fracción tiende a 0.`],
    },
    {
      id: "m-infinito",
      label: "¿Qué significa que m salga infinito?",
      message: "Que f crece más deprisa que cualquier recta (como x² o eˣ): no hay asíntota oblicua por ese lado.",
    },
  ],
  [
    {
      id: "dos-lados",
      label: "¿La asíntota es la misma a los dos lados?",
      message: "En esta función sí: m y n salen iguales con x → +∞ y con x → −∞.",
    },
    {
      id: "por-que-dos-puntos",
      label: "¿Por qué la recta se mueve con dos puntos?",
      message: "Porque dos puntos fijan una recta: la diferencia de alturas da la pendiente m y la posición, la ordenada n.",
    },
  ],
];
