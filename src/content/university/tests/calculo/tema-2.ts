import type { TestQuestion } from "../types";

const r = String.raw;

/** Tema 2. La integral: preguntas propias del tipo de las de los parciales. */
export const TEMA_2: TestQuestion[] = [
  {
    id: "c2-primitiva",
    lesson: "primitivas",
    q: "¿Cuál es la primitiva de $f(x) = 3x^2 - 2$ cuya gráfica pasa por $(1;\\ 4)$?",
    options: ["$x^3 - 2x + 5$", "$x^3 - 2x + 4$", "$6x + 4$", "$x^3 - 2x + 3$"],
    answer: 0,
    steps: [
      { say: "Integramos término a término y añadimos la constante:", tex: r`F(x) = x^3 - 2x + c` },
      { say: "Imponemos que la gráfica pase por (1; 4) y despejamos c:", tex: r`1 - 2 + c = 4 \Rightarrow c = 5` },
    ],
  },
  {
    id: "c2-cambio",
    lesson: "cambio-variable",
    q: "¿Cuánto vale $\\int_0^{2} x\\,e^{x^2}\\,dx$?",
    options: ["$e^4 - 1$", "$\\frac{e^4 - 1}{2}$", "$\\frac{e^4}{2}$", "$2e^4 - 2$"],
    answer: 1,
    steps: [
      { say: "Con t = x², dt = 2x dx: la x y el dx forman dt/2, y los límites pasan a 0 y 4:", tex: r`\int_0^2 x\,e^{x^2}\,dx = \frac{1}{2}\int_0^4 e^{t}\,dt` },
      { say: "Aplicamos Barrow en t:", tex: r`\frac{1}{2}\Big[e^{t}\Big]_0^4 = \frac{e^4 - 1}{2}` },
    ],
  },
  {
    id: "c2-partes",
    lesson: "partes-trigonometricas",
    q: "Para calcular $\\int x \\ln x\\,dx$ por partes, ¿qué elección conviene?",
    options: ["$u = x,\\ dv = \\ln x\\,dx$", "$u = x\\ln x,\\ dv = dx$", "$u = \\ln x,\\ dv = x\\,dx$", "$u = 1,\\ dv = x\\ln x\\,dx$"],
    answer: 2,
    steps: [
      { say: "Al derivar ln x queda 1/x, que se simplifica con la x, y la x se integra sin problema:", tex: r`du = \frac{dx}{x},\quad v = \frac{x^2}{2}` },
      { say: "La integral nueva es inmediata:", tex: r`\frac{x^2}{2}\ln x - \int \frac{x}{2}\,dx = \frac{x^2}{2}\ln x - \frac{x^2}{4} + c` },
    ],
  },
  {
    id: "c2-coseno-cuadrado",
    lesson: "partes-trigonometricas",
    q: "¿Cuánto vale $\\int_0^{\\pi/2} \\cos^2 x\\,dx$?",
    options: ["$\\frac{\\pi}{2}$", "$\\frac{\\pi}{8}$", "$\\pi$", "$\\frac{\\pi}{4}$"],
    answer: 3,
    steps: [
      { say: "Bajamos el grado con el coseno del ángulo doble:", tex: r`\cos^2 x = \frac{1 + \cos 2x}{2}` },
      { say: "Integramos y aplicamos Barrow; el seno de 2x vale 0 en los dos extremos:", tex: r`\left[\frac{x}{2} + \frac{\operatorname{sen} 2x}{4}\right]_0^{\pi/2} = \frac{\pi}{4}` },
    ],
  },
  {
    id: "c2-fracciones",
    lesson: "racionales",
    q: "¿Cuál es la descomposición de $\\frac{3x + 1}{x^2 - 1}$ en fracciones simples?",
    options: ["$\\frac{1}{x - 1} + \\frac{2}{x + 1}$", "$\\frac{2}{x - 1} + \\frac{1}{x + 1}$", "$\\frac{2}{x - 1} - \\frac{1}{x + 1}$", "$\\frac{3}{x - 1} + \\frac{1}{x + 1}$"],
    answer: 1,
    steps: [
      { say: "Factorizamos el denominador, (x − 1)(x + 1), y quitamos denominadores:", tex: r`3x + 1 = A\,(x + 1) + B\,(x - 1)` },
      { say: "Damos a x el valor de cada raíz:", tex: r`x = 1:\ 4 = 2A \Rightarrow A = 2;\quad x = -1:\ -2 = -2B \Rightarrow B = 1` },
    ],
  },
  {
    id: "c2-arcotangente",
    lesson: "racionales",
    q: "¿Cuál es una primitiva de $\\frac{1}{x^2 + 4}$?",
    options: ["$\\operatorname{arctg}\\frac{x}{2}$", "$\\frac{1}{4}\\operatorname{arctg}\\frac{x}{4}$", "$\\frac{1}{2}\\operatorname{arctg}\\frac{x}{2}$", "$\\frac{1}{2}\\ln(x^2 + 4)$"],
    answer: 2,
    steps: [
      { say: "Sacamos el 4 factor común para que quede 1 + t² abajo:", tex: r`\frac{1}{x^2 + 4} = \frac{1}{4} \cdot \frac{1}{1 + (x/2)^2}` },
      { say: "Con t = x/2, dx = 2 dt, y sale la arcotangente:", tex: r`\frac{1}{4}\int \frac{2\,dt}{1 + t^2} = \frac{1}{2}\operatorname{arctg}\frac{x}{2}` },
    ],
  },
  {
    id: "c2-sumas",
    lesson: "riemann",
    q: "Sea $f$ creciente en $[a;\\ b]$ y $P$ una partición. ¿Qué es cierto de sus sumas inferior $s(P)$ y superior $S(P)$?",
    options: [
      "$S(P) \\le \\int_a^b f \\le s(P)$ y al refinar $S - s$ no crece",
      "$s(P) \\le \\int_a^b f \\le S(P)$ y al refinar $S - s$ crece",
      "$s(P) = S(P)$ para cualquier partición, por ser monótona",
      "$s(P) \\le \\int_a^b f \\le S(P)$ y al refinar $S - s$ no crece",
    ],
    answer: 3,
    steps: [
      { say: "Los rectángulos de la inferior quedan dentro de la región y los de la superior la cubren:", tex: r`s(P) \le \int_a^b f \le S(P)` },
      { say: "Al añadir puntos, cada rectángulo se parte: la inferior no baja y la superior no sube:", tex: r`s(P) \le s(Q) \le S(Q) \le S(P)` },
    ],
  },
  {
    id: "c2-integrable",
    lesson: "riemann",
    q: "¿Cuál de estas funciones NO es integrable Riemann en $[0;\\ 1]$?",
    options: [
      "$f(x) = x^2$",
      "$f(x) = 1$ si $x$ es racional y $0$ si no lo es",
      "una función acotada con un único salto en $x = 1/2$",
      "$f(x) = \\operatorname{sen} x$",
    ],
    answer: 1,
    steps: [
      { say: "En cualquier trozo hay racionales e irracionales: el máximo es 1 y el mínimo 0, afinemos lo que afinemos.", tex: r`S(P) = 1,\quad s(P) = 0` },
      { say: "Las dos sumas no se acercan nunca, así que no hay integral. Las continuas y las acotadas con un salto sí son integrables.", tex: r`S(P) - s(P) = 1` },
    ],
  },
  {
    id: "c2-promedio",
    lesson: "propiedades-promedio",
    q: "¿Cuál es el valor promedio de $f(x) = 3x^2$ en $[0;\\ 2]$?",
    options: ["$8$", "$12$", "$4$", "$6$"],
    answer: 2,
    steps: [
      { say: "Calculamos la integral con Barrow:", tex: r`\int_0^2 3x^2\,dx = \Big[x^3\Big]_0^2 = 8` },
      { say: "Dividimos entre la longitud del intervalo:", tex: r`\bar f = \frac{8}{2 - 0} = 4` },
    ],
  },
  {
    id: "c2-signo",
    lesson: "propiedades-promedio",
    q: "¿Cuánto valen $\\int_{-1}^{1} x^3\\,dx$ y el área entre $y = x^3$ y el eje en $[-1;\\ 1]$?",
    options: ["integral $0$; área $\\frac{1}{2}$", "integral $0$; área $0$", "integral $\\frac{1}{2}$; área $\\frac{1}{2}$", "integral $\\frac{1}{4}$; área $\\frac{1}{2}$"],
    answer: 0,
    steps: [
      { say: "x³ es impar: la parte de [−1; 0] es la de [0; 1] con signo contrario, y en la integral se compensan:", tex: r`\int_{-1}^{1} x^3\,dx = \left[\frac{x^4}{4}\right]_{-1}^{1} = 0` },
      { say: "Para el área sumamos las dos partes en valor absoluto:", tex: r`A = 2\int_0^1 x^3\,dx = \frac{1}{2}` },
    ],
  },
  {
    id: "c2-fundamental",
    lesson: "teorema-fundamental",
    q: "Si $F(x) = \\int_0^{x^3} \\cos t\\,dt$, ¿cuánto vale $F'(x)$?",
    options: ["$\\cos(x^3)$", "$3x^2\\operatorname{sen}(x^3)$", "$\\operatorname{sen}(x^3)$", "$3x^2\\cos(x^3)$"],
    answer: 3,
    steps: [
      { say: "Por el teorema fundamental, al derivar se evalúa la función de dentro en el límite de arriba, con la regla de la cadena:", tex: r`\frac{d}{dx}\int_0^{g(x)} f(t)\,dt = f(g(x))\,g'(x)` },
      { say: "Con f = cos y g(x) = x³, se multiplica por g′(x) = 3x²:", tex: r`F'(x) = \cos(x^3) \cdot 3x^2` },
    ],
  },
  {
    id: "c2-barrow",
    lesson: "teorema-fundamental",
    q: "¿Por qué no se puede aplicar Barrow directamente a $\\int_{-1}^{1} \\frac{dx}{x^2}$?",
    options: [
      "Porque la primitiva $-1/x$ da un valor negativo",
      "Porque $1/x^2$ no es continua en $[-1;\\ 1]$",
      "Porque los límites de integración son simétricos",
      "Porque $1/x^2$ es una función par en $[-1;\\ 1]$",
    ],
    answer: 1,
    steps: [
      { say: "Barrow pide la función continua en todo el intervalo, y 1/x² tiene una asíntota en x = 0:", tex: r`\lim_{x \to 0} \frac{1}{x^2} = +\infty` },
      { say: "Aplicado a ciegas saldría −2, negativo para una función positiva: en realidad es impropia y diverge.", tex: r`\left[-\frac{1}{x}\right]_{-1}^{1} = -2` },
    ],
  },
  {
    id: "c2-alfa",
    lesson: "impropias-primera",
    q: "¿Para qué valores de $\\alpha$ converge $\\int_1^{+\\infty} \\frac{dx}{x^{\\alpha}}$?",
    options: ["$\\alpha < 1$", "$\\alpha > 1$", "$\\alpha \\ge 1$", "$\\alpha > 0$"],
    answer: 1,
    steps: [
      { say: "Con α distinto de 1, integramos hasta t:", tex: r`\int_1^{t} x^{-\alpha}\,dx = \frac{t^{1 - \alpha} - 1}{1 - \alpha}` },
      { say: "Si α > 1, la potencia de t tiende a 0 y el límite es finito; si α < 1 crece sin límite, y con α = 1 sale ln t, que también diverge.", tex: r`\alpha > 1 \Rightarrow \frac{1}{\alpha - 1}` },
    ],
  },
  {
    id: "c2-comparacion",
    lesson: "impropias-primera",
    q: "¿Qué carácter tiene $\\int_1^{+\\infty} \\frac{\\sqrt{x}}{x^2 + 1}\\,dx$?",
    options: [
      "Divergente, como $\\int_1^{+\\infty} x^{-1/2}\\,dx$",
      "Convergente, como $\\int_1^{+\\infty} x^{-2}\\,dx$",
      "Convergente, como $\\int_1^{+\\infty} x^{-3/2}\\,dx$",
      "Divergente, como $\\int_1^{+\\infty} x^{-1}\\,dx$",
    ],
    answer: 2,
    steps: [
      { say: "Comparamos grados: arriba x elevado a 1/2 y abajo x²; la diferencia es 3/2:", tex: r`\frac{\sqrt{x}}{x^2 + 1} \approx \frac{x^{1/2}}{x^2} = \frac{1}{x^{3/2}}` },
      { say: "El cociente con 1/x elevado a 3/2 tiende a 1, y 3/2 > 1, así que converge:", tex: r`\lim_{x \to +\infty} \frac{\sqrt{x}\,x^{3/2}}{x^2 + 1} = 1` },
    ],
  },
  {
    id: "c2-segunda",
    lesson: "impropias-segunda",
    q: "¿Cuánto vale $\\int_0^{1} \\frac{dx}{\\sqrt[3]{x}}$?",
    options: ["$\\frac{2}{3}$", "$3$", "$\\frac{1}{2}$", "$\\frac{3}{2}$"],
    answer: 3,
    steps: [
      { say: "La función no está acotada cerca de 0: integramos desde t y pasamos al límite.", tex: r`\int_t^1 x^{-1/3}\,dx = \frac{3}{2}\left(1 - t^{2/3}\right)` },
      { say: "Cuando t tiende a 0, la potencia de t tiende a 0:", tex: r`\lim_{t \to 0^+} \frac{3}{2}\left(1 - t^{2/3}\right) = \frac{3}{2}` },
    ],
  },
  {
    id: "c2-gamma",
    lesson: "impropias-segunda",
    q: "¿Cuánto vale $\\Gamma(4)$?",
    options: ["$6$", "$24$", "$4$", "$12$"],
    answer: 0,
    steps: [
      { say: "Usamos la propiedad que sale integrando por partes:", tex: r`\Gamma(p + 1) = p\,\Gamma(p)` },
      { say: "Bajamos hasta 1, donde vale 1, y queda un factorial:", tex: r`\Gamma(4) = 3 \cdot 2 \cdot 1 \cdot \Gamma(1) = 6` },
    ],
  },
  {
    id: "c2-area",
    lesson: "areas",
    q: "¿Cuál es el área de la región limitada por $y = x^2$ e $y = x$?",
    options: ["$\\frac{1}{3}$", "$\\frac{1}{2}$", "$\\frac{5}{6}$", "$\\frac{1}{6}$"],
    answer: 3,
    steps: [
      { say: "Las curvas se cortan donde x² = x, en 0 y en 1; entre ellas la recta va por arriba:", tex: r`x^2 = x \Rightarrow x = 0,\ x = 1` },
      { say: "Integramos la de arriba menos la de abajo:", tex: r`\int_0^1 (x - x^2)\,dx = \frac{1}{2} - \frac{1}{3} = \frac{1}{6}` },
    ],
  },
  {
    id: "c2-cono",
    lesson: "volumenes",
    q: "¿Qué volumen tiene el sólido que se obtiene al girar $y = x$, entre $0$ y $3$, alrededor del eje OX?",
    options: ["$27\\pi$", "$\\frac{9\\pi}{2}$", "$9\\pi$", "$3\\pi$"],
    answer: 2,
    steps: [
      { say: "Cada corte es un disco de radio x:", tex: r`V = \pi\int_0^3 x^2\,dx` },
      { say: "Aplicamos Barrow; es el cono de radio 3 y altura 3:", tex: r`\pi\left[\frac{x^3}{3}\right]_0^3 = 9\pi` },
    ],
  },
  {
    id: "c2-tubos",
    lesson: "volumenes",
    q: "Al girar alrededor de OY la región bajo $y = f(x) \\ge 0$ en $[a;\\ b]$, con $a \\ge 0$, ¿qué integral da el volumen?",
    options: ["$2\\pi\\int_a^b x\\,f(x)\\,dx$", "$\\pi\\int_a^b f(x)^2\\,dx$", "$2\\pi\\int_a^b f(x)\\,dx$", "$\\pi\\int_a^b x^2 f(x)\\,dx$"],
    answer: 0,
    steps: [
      { say: "Cada franja vertical en x da un tubo de radio x, altura f(x) y grosor dx:", tex: r`dV = 2\pi x\,f(x)\,dx` },
      { say: "Sumamos los tubos de a a b:", tex: r`V = 2\pi\int_a^b x\,f(x)\,dx` },
    ],
  },
];
