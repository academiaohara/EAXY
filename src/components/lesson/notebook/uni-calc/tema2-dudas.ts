import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 11 lecciones del Tema 2 de Cálculo (la integral), una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];
const r = String.raw;

export const N01_DOUBTS: Pages = [
  [
    {
      id: "primitiva-derivada",
      label: "¿Primitiva y derivada son lo mismo?",
      message: "Son operaciones contrarias: la derivada de F es f, y F es una primitiva de f.",
      detail: [r`Por ejemplo, $\operatorname{sen} x$ es primitiva de $\cos x$ porque $(\operatorname{sen} x)' = \cos x$.`],
    },
    {
      id: "pendiente-altura",
      label: "¿Por qué la pendiente de F es la altura de f?",
      message: "Porque F′ = f: la derivada de F en un punto es la pendiente de su tangente, y vale lo que f en ese punto.",
    },
  ],
  [
    {
      id: "por-que-c",
      label: "¿Por qué hay que poner + c?",
      message: "Porque al derivar una constante sale 0: x² y x² + 5 tienen la misma derivada. Sin la c faltarían primitivas.",
    },
    {
      id: "solo-esas",
      label: "¿Seguro que no hay otras primitivas?",
      message: "En un intervalo, dos primitivas de f tienen derivada igual, así que su diferencia tiene derivada 0 y es constante.",
      detail: ["Es una consecuencia del teorema del valor medio."],
    },
  ],
  [
    {
      id: "n-menos-1",
      label: "¿Por qué la fórmula de la potencia no vale para $n = -1$?",
      message: "Porque saldría dividir entre 0. La primitiva de 1/x es ln|x|.",
    },
    {
      id: "producto",
      label: "¿Y la integral de un producto?",
      message: "No hay regla directa: se usa un cambio de variable o integración por partes, según el caso.",
    },
  ],
  [
    {
      id: "una-sola",
      label: "¿Por qué la condición da una sola primitiva?",
      message: "Las primitivas son la misma curva desplazada en vertical: por un punto dado solo pasa una de ellas.",
    },
    {
      id: "c-negativa",
      label: "¿La constante puede salir negativa?",
      message: "Sí: c es cualquier número real. Su signo solo dice si la curva baja o sube respecto de G.",
    },
  ],
  [
    {
      id: "reto-corte",
      label: "¿Por qué muevo el corte con el eje y?",
      message: "Porque F(0) = 0² + c = c: el corte con el eje y es justo la constante.",
    },
    {
      id: "reto-cuenta",
      label: "¿Cómo lo compruebo con cuentas?",
      message: "Impón F(2) = 1: 4 + c = 1.",
      detail: ["Despeja c y comprueba que coincide con donde dejaste la curva."],
    },
  ],
];

export const N02_DOUBTS: Pages = [
  [
    {
      id: "dt",
      label: "¿Qué significa $dt = 2x\\,dx$?",
      message: "Es derivar t = x² y pasar el dx: dt/dx = 2x. Así se sustituye todo lo que lleva x.",
    },
    {
      id: "deshacer",
      label: "¿Por qué hay que deshacer el cambio?",
      message: "Porque la pregunta era en x: la primitiva tiene que quedar en función de x.",
    },
  ],
  [
    {
      id: "limites",
      label: "¿Por qué cambian los límites?",
      message: "Porque a y b son valores de x. Cuando x va de a a b, t = g(x) va de g(a) a g(b).",
    },
    {
      id: "misma-area",
      label: "¿Cómo puede ser la misma área si la región es distinta?",
      message: "El cambio estira el eje: donde la región se ensancha, se hace más baja en la misma proporción.",
    },
  ],
  [
    {
      id: "elegir",
      label: "¿Cómo sé qué cambio hacer?",
      message: "Busca una función cuya derivada también esté (o casi) en el integrando, o algo que estorbe: una raíz, una exponencial.",
    },
    {
      id: "trig",
      label: "¿Por qué t = cos x si es impar en seno?",
      message: "Se separa un sen x para el dt y lo que queda tiene potencias pares de seno, que se pasan a coseno con sen² = 1 − cos².",
    },
  ],
  [
    {
      id: "sin-volver",
      label: "¿Puedo volver a x en vez de cambiar los límites?",
      message: "Sí: se deshace el cambio y se usan los límites de x. Da lo mismo, pero cambiar los límites ahorra un paso.",
    },
    {
      id: "decreciente",
      label: "¿Y si g(b) sale menor que g(a)?",
      message: "Se deja así: la integral con los límites al revés cambia de signo y el resultado sale bien.",
    },
  ],
  [
    {
      id: "reto-t",
      label: "¿Cuánto vale el nuevo límite?",
      message: "Es el valor de t = x² cuando x vale el límite de arriba, 1,2.",
    },
    {
      id: "reto-inicio",
      label: "¿Y el límite de abajo?",
      message: "Con x = 0, t = 0² = 0: no cambia.",
    },
  ],
];

export const N03_DOUBTS: Pages = [
  [
    {
      id: "de-donde",
      label: "¿De dónde sale la fórmula?",
      message: "De la derivada del producto: (uv)′ = u′v + uv′. Se integra y se despeja la integral de u v′.",
    },
    {
      id: "elegir-u",
      label: "¿Cómo elijo u y dv?",
      message: "u, lo que se simplifica al derivar; dv, lo que se sabe integrar. Si la integral nueva es peor, prueba al revés.",
    },
  ],
  [
    {
      id: "ln-dx",
      label: "¿Por qué ln x se hace por partes si no es un producto?",
      message: "Se ve como ln x · 1: u = ln x y dv = dx. Al derivar el ln queda 1/x, que se simplifica con la x.",
    },
    {
      id: "ciclica",
      label: "¿No estamos dando vueltas en círculo?",
      message: "No: la integral vuelve con signo menos y se despeja como una incógnita, I = algo − I.",
    },
  ],
  [
    {
      id: "angulo-doble",
      label: "¿De dónde sale sen² x = (1 − cos 2x)/2?",
      message: "De cos 2x = cos² x − sen² x = 1 − 2 sen² x. Se despeja sen² x.",
    },
    {
      id: "impares",
      label: "¿Y con potencias impares?",
      message: "Se separa un factor: sen³ x = sen² x · sen x = (1 − cos² x) sen x, y t = cos x.",
    },
  ],
  [
    {
      id: "constante-v",
      label: "¿Por qué v va sin constante?",
      message: "Cualquier primitiva sirve: la constante se cancelaría en u v − ∫ v du. Se pone una sola c al final.",
    },
    {
      id: "cuantas-veces",
      label: "¿Cuántas veces hay que aplicar partes?",
      message: "Tantas como el grado del polinomio: cada vez baja uno.",
    },
  ],
];

export const N04_DOUBTS: Pages = [
  [
    {
      id: "dividir",
      label: "¿Por qué hay que dividir primero?",
      message: "La descomposición en fracciones simples solo funciona si el grado de arriba es menor. Si no, se divide y queda cociente más resto/divisor.",
    },
    {
      id: "valor-absoluto",
      label: "¿Por qué ln con valor absoluto?",
      message: "Porque x − α puede ser negativo y el logaritmo solo existe para positivos; la derivada de ln|x| es 1/x a los dos lados.",
    },
  ],
  [
    {
      id: "potencias",
      label: "¿Por qué una fracción por cada potencia?",
      message: "Con solo A/(x − α)² no se pueden obtener todos los numeradores: hace falta también la de potencia 1.",
    },
    {
      id: "sin-ln",
      label: "¿Por qué la de potencia 2 no da logaritmo?",
      message: "Es (x − α)⁻²: se integra como potencia y sale −(x − α)⁻¹.",
    },
  ],
  [
    {
      id: "completar",
      label: "¿Cómo se completa el cuadrado?",
      message: "x² + 4x + 13: la mitad de 4 es 2, (x + 2)² = x² + 4x + 4, y faltan 9 = 3².",
    },
    {
      id: "arctg",
      label: "¿Por qué sale una arcotangente?",
      message: "Con t = (x + 2)/3 queda la integral de 1/(1 + t²), que es la arcotangente.",
    },
  ],
  [
    {
      id: "valores",
      label: "¿Por qué doy a x el valor de las raíces?",
      message: "Porque así se anulan todos los sumandos menos uno, y A o B salen directos.",
      detail: ["También vale igualar coeficientes, pero es más largo."],
    },
    {
      id: "comprobar",
      label: "¿Cómo compruebo la descomposición?",
      message: "Suma las fracciones simples con denominador común: tienes que volver a la fracción de partida.",
    },
  ],
  [
    {
      id: "reto-a",
      label: "¿Cómo sé cuánto vale A?",
      message: "Multiplica por x − 1 y pon x = 1: A es lo que queda de la fracción en ese punto.",
    },
    {
      id: "reto-asintota",
      label: "¿Por qué A manda cerca de x = 1?",
      message: "Cerca de x = 1, el sumando A/(x − 1) se dispara y el otro apenas cambia: la forma de la curva allí la decide A.",
    },
  ],
];

export const N05_DOUBTS: Pages = [
  [
    {
      id: "particion",
      label: "¿Los trozos tienen que ser iguales?",
      message: "No: una partición es cualquier lista ordenada de puntos. Iguales es lo más cómodo para calcular.",
    },
    {
      id: "altura",
      label: "¿Qué altura se pone a cada rectángulo?",
      message: "Depende de la suma: el máximo da la superior, el mínimo la inferior. Cualquier punto intermedio da una suma de Riemann.",
    },
  ],
  [
    {
      id: "encajada",
      label: "¿Por qué el área queda entre las dos sumas?",
      message: "Los rectángulos de la inferior quedan dentro de la región y los de la superior la cubren.",
    },
    {
      id: "creciente",
      label: "¿Dónde está el máximo de cada trozo?",
      message: "Si f es creciente, en el extremo derecho; si es decreciente, en el izquierdo.",
    },
  ],
  [
    {
      id: "dirichlet",
      label: "¿Por qué la de racionales e irracionales no es integrable?",
      message: "En cualquier trozo hay racionales e irracionales: el mínimo es 1 y el máximo 2. La inferior vale b − a y la superior 2(b − a), afines lo que se afinen.",
    },
    {
      id: "continua",
      label: "¿Toda continua es integrable?",
      message: "Sí, en un intervalo cerrado. Y también las monótonas, aunque tengan saltos.",
    },
  ],
  [
    {
      id: "sumas",
      label: "¿De dónde sale la suma de los cuadrados?",
      message: "Es una fórmula conocida que se prueba por inducción: 1² + 2² + … + n² = n(n + 1)(2n + 1)/6.",
    },
    {
      id: "limite",
      label: "¿Por qué la inferior da lo mismo?",
      message: "Porque S − s tiende a 0 al aumentar n: las dos sumas acaban en el mismo número.",
    },
  ],
  [
    {
      id: "reto-diferencia",
      label: "¿Cuánto vale S − s para x² en [0; 1]?",
      message: "Es el último rectángulo de la superior menos el primero de la inferior: (1 − 0) · 1/n = 1/n.",
    },
    {
      id: "reto-gruesa",
      label: "¿Qué es la partición más gruesa?",
      message: "La que tiene menos trozos de entre las que cumplen la condición.",
    },
  ],
];

export const N06_DOUBTS: Pages = [
  [
    {
      id: "orden",
      label: "¿Por qué cambia el signo al cambiar los límites?",
      message: "Por Barrow: G(a) − G(b) = −(G(b) − G(a)).",
    },
    {
      id: "c-fuera",
      label: "¿El punto c tiene que estar entre a y b?",
      message: "No: con el convenio del signo, la fórmula vale para cualquier c donde f sea integrable.",
    },
  ],
  [
    {
      id: "area-integral",
      label: "¿Integral y área son lo mismo?",
      message: "Solo si f ≥ 0. Si f es negativa en un trozo, ese trozo resta en la integral pero suma en el área.",
    },
    {
      id: "desigualdad",
      label: "¿Para qué sirve la desigualdad con el valor absoluto?",
      message: "Para acotar integrales sin calcularlas: si |f| ≤ M en [a; b], la integral no pasa de M(b − a).",
    },
  ],
  [
    {
      id: "c-donde",
      label: "¿Cómo se encuentra c?",
      message: "El teorema asegura que existe. Para calcularlo, se resuelve f(c) = media y se queda la solución del intervalo.",
    },
    {
      id: "continua",
      label: "¿Por qué hace falta que f sea continua?",
      message: "Con un salto, f podría no tomar nunca su valor medio.",
    },
  ],
  [
    {
      id: "media",
      label: "¿Por qué se divide entre b − a?",
      message: "Porque el área del rectángulo es base por altura: la altura es el área entre la base.",
    },
    {
      id: "varias",
      label: "¿Puede haber varios c?",
      message: "Sí: el teorema asegura al menos uno.",
    },
  ],
  [
    {
      id: "reto-integral",
      label: "¿Cuánto vale el área bajo x² de 0 a 3?",
      message: "Por Barrow, [x³/3] de 0 a 3 = 27/3.",
    },
    {
      id: "reto-cruce",
      label: "¿Por qué la recta corta a la parábola?",
      message: "La altura media está entre el mínimo y el máximo de f, así que la horizontal la corta: ahí está c.",
    },
  ],
];

export const N07_DOUBTS: Pages = [
  [
    {
      id: "muda",
      label: "¿Por qué la variable de dentro se llama t?",
      message: "Porque x ya es el extremo. La de dentro solo recorre el intervalo; da igual su nombre.",
    },
    {
      id: "a-fijo",
      label: "¿Qué pasa si cambio a?",
      message: "La función integral cambia en una constante: es otra primitiva de f.",
    },
  ],
  [
    {
      id: "franja",
      label: "¿Por qué la derivada es f(x)?",
      message: "Al pasar de x a x + h, el área crece casi una franja de base h y altura f(x). Entre h, queda f(x).",
    },
    {
      id: "cadena",
      label: "¿Por qué se multiplica por g′(x) con un límite g(x)?",
      message: "Es una composición: F(g(x)), y su derivada es F′(g(x)) · g′(x) = f(g(x)) · g′(x).",
    },
  ],
  [
    {
      id: "constante",
      label: "¿Por qué no hace falta la constante en Barrow?",
      message: "Porque (G(b) + c) − (G(a) + c) = G(b) − G(a): la c se va.",
    },
    {
      id: "asintota",
      label: "¿Qué pasa si f tiene una asíntota en [a; b]?",
      message: "Barrow no se puede aplicar directamente: la integral es impropia y hay que hacerla con límites.",
      detail: [r`Por ejemplo, $\int_{-1}^{1} \frac{dx}{x^2}$ no vale $-2$: diverge.`],
    },
  ],
  [
    {
      id: "dos-limites",
      label: "¿Y si los dos límites dependen de x?",
      message: "Se parte en un punto fijo: lo de arriba suma y lo de abajo resta, cada uno con su regla de la cadena.",
    },
    {
      id: "lhopital",
      label: "¿Por qué sale 0/0 en esos límites?",
      message: "La integral de 0 a 0 vale 0: si x tiende a 0, la integral tiende a 0.",
    },
  ],
  [
    {
      id: "reto-maximo",
      label: "¿Dónde es máxima la función integral?",
      message: "Donde su derivada, que es f, pasa de positiva a negativa.",
    },
    {
      id: "reto-restar",
      label: "¿Por qué baja F después?",
      message: "Porque f es negativa: el área está por debajo del eje y resta.",
    },
  ],
];

export const N08_DOUBTS: Pages = [
  [
    {
      id: "infinito",
      label: "¿Cómo se integra hasta infinito?",
      message: "No se puede directamente: se integra hasta t, que es un número, y luego se hace crecer t.",
    },
    {
      id: "partir",
      label: "¿Por qué hay que partir de −∞ a +∞?",
      message: "Porque son dos límites independientes; si uno diverge, la integral diverge aunque se compensen.",
    },
  ],
  [
    {
      id: "finita",
      label: "¿Cómo puede ser finita un área que no acaba?",
      message: "Si la función baja lo bastante rápido, cada trozo añade tan poco que el total se acerca a un número.",
    },
    {
      id: "alpha",
      label: "¿Por qué 1/x diverge y 1/x² no?",
      message: "La primitiva de 1/x es ln x, que crece sin límite; la de 1/x² es −1/x, que tiende a 0.",
    },
  ],
  [
    {
      id: "grado",
      label: "¿Cómo elijo α?",
      message: "Para un cociente de polinomios, α es el grado de abajo menos el de arriba.",
      detail: [r`$\frac{x + 1}{x^3 + 1}$: $3 - 1 = 2$, se compara con $1/x^2$.`],
    },
    {
      id: "positiva",
      label: "¿Por qué el criterio pide f ≥ 0?",
      message: "Porque compara áreas: con signos cambiantes podría haber compensaciones que el criterio no ve.",
    },
  ],
  [
    {
      id: "t-numero",
      label: "¿Puedo sustituir infinito en la primitiva?",
      message: "Se escribe como límite: es lo que da sentido a «sustituir el infinito».",
    },
    {
      id: "oscilante",
      label: "¿Qué es una integral oscilante?",
      message: "Cuando el límite no existe: por ejemplo, la integral de cos x de 0 a +∞, que da sen t y oscila.",
    },
  ],
  [
    {
      id: "reto-formula",
      label: "¿Cuánto vale el área hasta t?",
      message: "La primitiva de 1/x² es −1/x: de 1 a t sale 1 − 1/t.",
    },
    {
      id: "reto-uno",
      label: "¿Por qué nunca pasa de 1?",
      message: "Porque 1/t es siempre positivo: 1 − 1/t es menor que 1 y se acerca a 1 cuando t crece.",
    },
  ],
];

export const N09_DOUBTS: Pages = [
  [
    {
      id: "segunda",
      label: "¿Qué diferencia hay con las de primera especie?",
      message: "En las de primera, el intervalo no acaba; en las de segunda, el intervalo es acotado pero la función se dispara.",
    },
    {
      id: "oculta",
      label: "¿Cómo se ve que una integral es impropia?",
      message: "Se buscan ceros del denominador o puntos como el 0 de ln x dentro de [a; b]: hay que mirar la función, no solo los límites.",
    },
  ],
  [
    {
      id: "al-reves",
      label: "¿Por qué el criterio va al revés que en el infinito?",
      message: "Cerca de 0, cuanto mayor es α, más rápido se dispara 1/x^α y más área hay. En el infinito, mayor α es bajar más rápido.",
    },
    {
      id: "alpha-uno",
      label: "¿Y con α = 1?",
      message: "Diverge en los dos casos: la primitiva es un logaritmo, que se va a infinito en 0 y en +∞.",
    },
  ],
  [
    {
      id: "factorial",
      label: "¿Por qué Γ(n) es un factorial?",
      message: "Por partes sale Γ(p + 1) = p Γ(p). Como Γ(1) = 1, Γ(2) = 1, Γ(3) = 2, Γ(4) = 6…",
    },
    {
      id: "para-que",
      label: "¿Para qué sirven Gamma y Beta?",
      message: "Muchas integrales con potencias, exponenciales o senos y cosenos se escriben como Γ o B y se calculan con sus propiedades.",
    },
  ],
  [
    {
      id: "partir",
      label: "¿Por qué hay que partir en la asíntota?",
      message: "Porque la definición de límite es por un lado: hay que acercarse por la izquierda y por la derecha por separado.",
    },
    {
      id: "comparar",
      label: "¿Cómo comparo cerca del punto?",
      message: "Se mira cómo se dispara: si f se parece a K/(x − c)^α cerca de c, tiene el mismo carácter que esa.",
    },
  ],
  [
    {
      id: "reto-formula",
      label: "¿Cuánto vale el área de ε a 1?",
      message: "La primitiva de 1/√x es 2√x: de ε a 1 sale 2 − 2√ε.",
    },
    {
      id: "reto-dos",
      label: "¿Qué pasa al acercar ε a 0?",
      message: "√ε tiende a 0 y el área a 2: converge aunque la función no esté acotada.",
    },
  ],
];

export const N10_DOUBTS: Pages = [
  [
    {
      id: "cortes",
      label: "¿Por qué hay que buscar los cortes con el eje?",
      message: "Porque en ellos f cambia de signo, y el valor absoluto cambia de fórmula.",
    },
    {
      id: "integral-cero",
      label: "¿Puede la integral ser 0 y el área no?",
      message: "Sí: si la parte de arriba y la de abajo son iguales, se compensan en la integral pero suman en el área.",
    },
  ],
  [
    {
      id: "arriba",
      label: "¿Cómo sé cuál está arriba?",
      message: "Evalúa las dos en un punto entre los cortes: la que da más está arriba en todo ese trozo.",
    },
    {
      id: "eje",
      label: "¿Importa que la región esté por debajo del eje?",
      message: "No: f − g da la altura de la región, esté donde esté.",
    },
  ],
  [
    {
      id: "infinita",
      label: "¿Una región infinita puede tener área finita?",
      message: "Sí, si la integral impropia converge, como la de e^(−x).",
    },
    {
      id: "cuidado",
      label: "¿Siempre converge?",
      message: "No: la región bajo 1/x desde 1 es infinita y tiene área infinita.",
    },
  ],
  [
    {
      id: "varios-cortes",
      label: "¿Y si se cortan más de dos veces?",
      message: "Entre cada par de cortes seguidos se mira cuál está arriba y se suman las áreas.",
    },
    {
      id: "en-y",
      label: "¿Se puede integrar en y?",
      message: "Sí: a veces es más fácil con franjas horizontales, despejando x. La región es la misma.",
    },
  ],
  [
    {
      id: "reto-area",
      label: "¿Cuánto vale el área a la izquierda de k?",
      message: "La integral de x − x² de 0 a k: k²/2 − k³/3.",
    },
    {
      id: "reto-mitad",
      label: "¿Cuál es la mitad?",
      message: "El área total es 1/6, así que cada parte tiene que valer 1/12.",
    },
  ],
];

export const N11_DOUBTS: Pages = [
  [
    {
      id: "disco",
      label: "¿Por qué el disco tiene área π f(x)²?",
      message: "Es un círculo de radio f(x): el radio es la distancia de la curva al eje de giro.",
    },
    {
      id: "region-hueca",
      label: "¿Y si la región está entre dos curvas?",
      message: "Cada corte es una arandela: área π(f² − g²), con f la de fuera y g la de dentro.",
    },
  ],
  [
    {
      id: "tubo",
      label: "¿Por qué el tubo tiene volumen 2π x f(x) dx?",
      message: "Al abrirlo es casi una lámina: largo 2πx (la circunferencia), alto f(x) y grueso dx.",
    },
    {
      id: "que-metodo",
      label: "¿Discos o tubos?",
      message: "Los dos dan lo mismo. Alrededor de OY, los tubos evitan despejar x en función de y.",
    },
  ],
  [
    {
      id: "tercio",
      label: "¿Por qué el cono es un tercio del cilindro?",
      message: "Porque el radio crece en proporción a x y el área del disco, con su cuadrado: la integral de x² da h³/3.",
    },
    {
      id: "esfera",
      label: "¿Cómo sale la esfera?",
      message: r`Girando $y = \sqrt{r^2 - x^2}$ entre $-r$ y $r$: $\pi\int_{-r}^{r} (r^2 - x^2)\,dx = \frac{4\pi r^3}{3}$.`,
    },
  ],
  [
    {
      id: "pi",
      label: "¿Por qué se deja el π?",
      message: "El resultado es exacto con π; si se piden decimales, se multiplica al final.",
    },
    {
      id: "valor-absoluto",
      label: "¿Por qué el valor absoluto en los tubos?",
      message: "Porque el volumen es positivo y x o f(x) pueden ser negativos en el intervalo.",
    },
  ],
  [
    {
      id: "reto-formula",
      label: "¿Cuánto vale el volumen con radio r?",
      message: "V = π r² · 4/3: el del cono de altura 4.",
    },
    {
      id: "reto-despeje",
      label: "¿Cómo despejo r?",
      message: "Iguala π r² · 4/3 = 12π, quita π y despeja r².",
    },
  ],
];
