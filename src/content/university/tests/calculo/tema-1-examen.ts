import type { TestQuestion } from "../types";

const r = String.raw;

/** Tema 1. Funciones de una variable: preguntas de test de exámenes parciales de la asignatura. */
export const TEMA_1_EXAMEN: TestQuestion[] = [
  {
    id: "c1x-inversa-seno",
    lesson: "funciones-elementales",
    q: "Se considera la función $f(x) = \\operatorname{sen} x$. ¿Qué afirmación es cierta?",
    options: [
      "La función $\\cos x$ es la inversa de $f$ en $[-\\pi/2;\\ \\pi/2]$",
      "La función $\\operatorname{arcsen} x$ es la inversa de $f$ en $[0;\\ \\pi]$",
      "La función $\\operatorname{arcsen} x$ es la inversa de $f$ en $[0;\\ 2\\pi]$",
      "La función $\\operatorname{arcsen} x$ es la inversa de $f$ en $[-\\pi/2;\\ \\pi/2]$",
    ],
    answer: 3,
    steps: [
      {
        say: "Para tener inversa, la función tiene que ser inyectiva en el intervalo: el seno lo es donde es estrictamente creciente.",
        tex: r`f'(x) = \cos x > 0\ \text{en}\ \left(-\tfrac{\pi}{2};\, \tfrac{\pi}{2}\right)`,
      },
      {
        say: "En ese intervalo toma una sola vez cada valor de −1 a 1, y su inversa es el arcoseno:",
        tex: r`\operatorname{arcsen}(\operatorname{sen} x) = x,\quad x \in \left[-\tfrac{\pi}{2};\, \tfrac{\pi}{2}\right]`,
      },
    ],
  },
  {
    id: "c1x-dominio-raiz",
    lesson: "funciones-inversa",
    q: "Se considera la función $f(x) = \\frac{1}{\\sqrt{x^2 - 4}}$. ¿Cuál es su dominio?",
    options: [
      "$(-\\infty;\\ -2] \\cup [2;\\ +\\infty)$",
      "$(-\\infty;\\ -2) \\cup (2;\\ +\\infty)$",
      "$(-2;\\ 2)$",
      "$[-2;\\ 2]$",
    ],
    answer: 1,
    steps: [
      {
        say: "La raíz pide radicando mayor o igual que 0 y, como está en el denominador, no puede valer 0: el radicando tiene que ser positivo.",
        tex: r`x^2 - 4 > 0`,
      },
      {
        say: "x² − 4 = (x − 2)(x + 2) es positivo fuera de sus raíces −2 y 2:",
        tex: r`x < -2\ \text{o}\ x > 2`,
      },
    ],
  },
  {
    id: "c1x-rolle-coseno",
    lesson: "valor-medio",
    q: "Se considera la función $f(x) = \\cos x$ en el intervalo $[0;\\ 2\\pi]$. ¿Qué afirmación es cierta?",
    options: [
      "El punto $c$ que predice el teorema de Rolle es $0$",
      "El punto $c$ que predice el teorema de Rolle es $\\pi/2$",
      "El punto $c$ que predice el teorema de Rolle es $\\pi$",
      "La función no cumple las hipótesis de Rolle en $[0;\\ 2\\pi]$",
    ],
    answer: 2,
    steps: [
      {
        say: "El coseno es continuo y derivable, y vale lo mismo en los dos extremos: se cumplen las hipótesis.",
        tex: r`\cos 0 = \cos 2\pi = 1`,
      },
      {
        say: "Rolle asegura un c del interior con derivada nula:",
        tex: r`f'(c) = -\operatorname{sen} c = 0,\ c \in (0;\,2\pi) \Rightarrow c = \pi`,
      },
    ],
  },
  {
    id: "c1x-limite-exp",
    lesson: "infinitesimos",
    q: "Se considera la función $f(x) = \\frac{(e^{x^2} - 1)\\cos x}{\\operatorname{sen} x^2}$. ¿Qué afirmación es cierta?",
    options: [
      "La función $f$ no tiene límite en $0$ porque los límites laterales no existen",
      "La función $f$ no es continua en $0$ porque no tiene límite en $0$",
      "La función $f$ tiene límite en $0$ y el valor del límite es $1$",
      "La función $f$ es continua en $0$ porque tiene límite en $0$ y el valor del límite es $1$",
    ],
    answer: 2,
    steps: [
      {
        say: "Cambiamos cada infinitésimo por su equivalente cuando x → 0:",
        tex: r`e^{x^2} - 1 \sim x^2,\quad \operatorname{sen} x^2 \sim x^2`,
      },
      {
        say: "Simplificamos, y el coseno tiende a 1:",
        tex: r`\lim_{x \to 0} \frac{x^2 \cos x}{x^2} = \cos 0 = 1`,
      },
    ],
  },
  {
    id: "c1x-cubica-recta",
    lesson: "continuidad",
    q: "Se consideran el polinomio $p(x) = x^3$ y la recta $y = 2 - 2x$. ¿Cuántas veces se cortan?",
    options: ["Se cortan solo una vez", "No se cortan", "Se cortan tres veces", "Se cortan dos veces"],
    answer: 0,
    steps: [
      {
        say: "Igualamos las dos y pasamos todo a un lado:",
        tex: r`x^3 = 2 - 2x \Rightarrow g(x) = x^3 + 2x - 2 = 0`,
      },
      {
        say: "g cambia de signo entre 0 y 1: por Bolzano hay al menos un corte.",
        tex: r`g(0) = -2 < 0,\quad g(1) = 1 > 0`,
      },
      {
        say: "Su derivada es siempre positiva: g es creciente y no puede anularse dos veces.",
        tex: r`g'(x) = 3x^2 + 2 > 0`,
      },
    ],
  },
  {
    id: "c1x-asintota-exp",
    lesson: "representacion",
    q: "Se considera la función $f(x) = \\frac{e^x}{x}$. ¿Qué afirmación es cierta?",
    options: [
      "El eje $OX$ es una asíntota horizontal por la derecha de $f$",
      "El eje $OX$ es una asíntota horizontal por la izquierda de $f$",
      "El eje $OX$ es una asíntota vertical de $f$",
      "$f$ no tiene asíntotas",
    ],
    answer: 1,
    steps: [
      {
        say: "Por la izquierda la exponencial tiende a 0 y x baja sin límite:",
        tex: r`\lim_{x \to -\infty} \frac{e^x}{x} = 0`,
      },
      {
        say: "Por la derecha la exponencial gana a x y no hay asíntota horizontal:",
        tex: r`\lim_{x \to +\infty} \frac{e^x}{x} = +\infty`,
      },
    ],
  },
  {
    id: "c1x-raiz-cuartica",
    lesson: "continuidad",
    q: "Se considera el polinomio $p(x) = 2x^4 + 8x + 2$. ¿Qué afirmación es cierta?",
    options: [
      "$p$ tiene una única raíz en el intervalo $(-1;\\ 0)$",
      "$p$ tiene más de una raíz en el intervalo $(-1;\\ 0)$",
      "$p$ no tiene raíces en el intervalo $(-1;\\ 0)$",
      "Ninguna de las respuestas anteriores es correcta",
    ],
    answer: 0,
    steps: [
      {
        say: "Hay cambio de signo en los extremos: por Bolzano, al menos una raíz.",
        tex: r`p(-1) = 2 - 8 + 2 = -4,\quad p(0) = 2`,
      },
      {
        say: "En (−1; 0) la derivada es positiva: p crece y solo corta una vez.",
        tex: r`p'(x) = 8(x^3 + 1) > 0\ \text{si}\ x > -1`,
      },
    ],
  },
  {
    id: "c1x-velocidad-media",
    lesson: "valor-medio",
    q: "La función $f(t) = 10 - \\frac{4}{t}$ es el espacio recorrido por un móvil en el intervalo de tiempo $[1;\\ 4]$. ¿En qué instante coincide la velocidad instantánea con la velocidad media en ese intervalo?",
    options: ["$t = -2$ y $t = 2$", "$t = 2$", "$t = 1$", "$t = 3$"],
    answer: 1,
    steps: [
      {
        say: "La velocidad media es el cociente de incrementos:",
        tex: r`\frac{f(4) - f(1)}{4 - 1} = \frac{9 - 6}{3} = 1`,
      },
      {
        say: "La instantánea es la derivada; la igualamos a 1 y nos quedamos con el t del intervalo:",
        tex: r`f'(t) = \frac{4}{t^2} = 1 \Rightarrow t = 2`,
      },
    ],
  },
  {
    id: "c1x-seno-oscila",
    lesson: "infinitesimos",
    q: "¿Cuánto vale $\\lim_{x \\to 0} x \\operatorname{sen} \\frac{1}{x}$?",
    options: [
      "No existe, porque no existe $\\lim_{x \\to 0} \\operatorname{sen} \\frac{1}{x}$",
      "Es $-\\infty$",
      "Es $+\\infty$",
      "Es $0$",
    ],
    answer: 3,
    steps: [
      {
        say: "El seno está entre −1 y 1, oscile como oscile:",
        tex: r`\left|x \operatorname{sen}\frac{1}{x}\right| \le |x|`,
      },
      {
        say: "Y |x| tiende a 0: un infinitésimo por una función acotada tiende a 0.",
        tex: r`-|x| \le x \operatorname{sen}\frac{1}{x} \le |x| \Rightarrow \lim_{x \to 0} x \operatorname{sen}\frac{1}{x} = 0`,
      },
    ],
  },
  {
    id: "c1x-weierstrass",
    lesson: "continuidad",
    q: "Sea $f$ una función continua en $[a;\\ b]$. ¿Qué afirmación es cierta?",
    options: [
      "Entonces existe $c \\in (a;\\ b)$ tal que $f(c) = 0$",
      "Entonces $f$ es derivable en $[a;\\ b]$",
      "Entonces $f$ alcanza máximo y mínimo absolutos en $[a;\\ b]$",
      "Ninguna de las respuestas anteriores es correcta",
    ],
    answer: 2,
    steps: [
      {
        say: "Es el teorema de Weierstrass: una función continua en un intervalo cerrado y acotado alcanza sus extremos.",
        tex: r`\exists\, x_1, x_2 \in [a;\,b]:\ f(x_1) \le f(x) \le f(x_2)`,
      },
      {
        say: "Continua no basta para ser derivable: el valor absoluto es continuo y en 0 tiene un pico.",
        tex: r`f(x) = |x|\ \text{en}\ [-1;\,1]`,
      },
    ],
  },
  {
    id: "c1x-asintota-log",
    lesson: "representacion",
    q: "Sea $f(x) = \\frac{\\ln x}{2x - 2}$. ¿Qué afirmación es cierta?",
    options: [
      "$x = 1$ es una asíntota vertical de $f$",
      "$f$ es continua en $1$",
      "$y = 0$ es una asíntota horizontal por la derecha y por la izquierda de $f$",
      "$y = 0$ es una asíntota horizontal por la derecha de $f$",
    ],
    answer: 3,
    steps: [
      {
        say: "El dominio es x > 0 sin el 1. En x = 1 sale 0/0 y el límite es finito, así que no hay asíntota vertical:",
        tex: r`\ln x \sim x - 1 \Rightarrow \lim_{x \to 1} \frac{x - 1}{2(x - 1)} = \frac{1}{2}`,
      },
      {
        say: "En el infinito el logaritmo crece más despacio que 2x − 2:",
        tex: r`\lim_{x \to +\infty} \frac{\ln x}{2x - 2} = \lim_{x \to +\infty} \frac{1/x}{2} = 0`,
      },
    ],
  },
  {
    id: "c1x-fermat",
    lesson: "extremos-optimizacion",
    q: "Sea $f$ una función derivable en un entorno de $x_0$. ¿Qué afirmación es cierta?",
    options: [
      "Si $f'(x_0) = 0$, entonces $x_0$ es un punto de inflexión de $f$",
      "Si $f'(x_0) = 0$, entonces $x_0$ es un extremo relativo de $f$",
      "Si $x_0$ es un extremo relativo de $f$, entonces $f'(x_0) = 0$",
      "Ninguna de las respuestas anteriores es correcta",
    ],
    answer: 2,
    steps: [
      {
        say: "En un máximo, los cocientes de incrementos son positivos a la izquierda y negativos a la derecha; si existe la derivada, vale 0:",
        tex: r`\frac{f(x) - f(x_0)}{x - x_0}:\ \ge 0\ \text{si}\ x < x_0;\ \le 0\ \text{si}\ x > x_0 \Rightarrow f'(x_0) = 0`,
      },
      {
        say: "Al revés falla: x³ tiene derivada 0 en 0 y no tiene extremo ahí.",
        tex: r`f(x) = x^3:\ f'(0) = 0`,
      },
    ],
  },
  {
    id: "c1x-rolle-racional",
    lesson: "valor-medio",
    q: "Se considera la función $f(x) = \\frac{x^2}{2 - x}$ en $[-2;\\ 1]$. ¿Qué afirmación es cierta?",
    options: [
      "Por el teorema de Rolle sabemos que existe $c \\in (-2;\\ 1)$ tal que $f'(c) = 0$",
      "Como no se cumplen las hipótesis de Rolle en $[-2;\\ 1]$, no existe $c \\in (-2;\\ 1)$ con $f'(c) = 0$",
      "Aunque no se cumplen las hipótesis de Rolle, puede existir $c \\in (-2;\\ 1)$ con $f'(c) = 0$",
      "Ninguna de las respuestas anteriores es correcta",
    ],
    answer: 0,
    steps: [
      {
        say: "El denominador solo se anula en x = 2, fuera del intervalo: f es continua y derivable en [−2; 1].",
        tex: r`2 - x = 0 \iff x = 2 \notin [-2;\,1]`,
      },
      {
        say: "Y vale lo mismo en los dos extremos, así que se cumple Rolle:",
        tex: r`f(-2) = \frac{4}{4} = 1,\quad f(1) = \frac{1}{1} = 1`,
      },
    ],
  },
  {
    id: "c1x-raiz-exp",
    lesson: "continuidad",
    q: "Se considera la función $f(x) = e^{-x} - x$. ¿Qué afirmación es cierta?",
    options: [
      "$f$ tiene una única raíz en el intervalo $(0;\\ 1)$",
      "$f$ no tiene raíces en el intervalo $(0;\\ 1)$",
      "$f$ puede tener más de una raíz en el intervalo $(0;\\ 1)$",
      "Ninguna de las respuestas anteriores es correcta",
    ],
    answer: 0,
    steps: [
      {
        say: "Cambia de signo en los extremos: por Bolzano hay al menos una raíz.",
        tex: r`f(0) = 1 > 0,\quad f(1) = e^{-1} - 1 < 0`,
      },
      {
        say: "La derivada es siempre negativa: f decrece y solo corta una vez.",
        tex: r`f'(x) = -e^{-x} - 1 < 0`,
      },
    ],
  },
  {
    id: "c1x-infinito-log",
    lesson: "infinitesimos",
    q: "Sea $f(x) = \\ln \\frac{1}{x}$. ¿Qué afirmación es cierta?",
    options: [
      "$f$ es un infinitésimo cuando $x \\to +\\infty$",
      "$f$ es un infinito cuando $x \\to +\\infty$",
      "$f$ es un infinitésimo cuando $x \\to 0^+$",
      "$f$ no es un infinito en ningún punto",
    ],
    answer: 1,
    steps: [
      {
        say: "Reescribimos con las propiedades del logaritmo:",
        tex: r`\ln\frac{1}{x} = -\ln x`,
      },
      {
        say: "Cuando x crece sin límite, ln x también: f baja sin límite y es un infinito.",
        tex: r`\lim_{x \to +\infty} (-\ln x) = -\infty`,
      },
    ],
  },
  {
    id: "c1x-inversa-tangente",
    lesson: "funciones-elementales",
    q: "Se considera la función $f(x) = \\operatorname{tg} x$. ¿Qué afirmación es cierta?",
    options: [
      "La función $\\operatorname{arctg} x$ es la inversa de $f$ en $[-\\pi/2;\\ \\pi/2]$",
      "La función $\\operatorname{arctg} x$ es la inversa de $f$ en $(-\\pi/2;\\ \\pi/2)$",
      "La función $\\operatorname{arctg} x$ es la inversa de $f$ en $[0;\\ \\pi]$",
      "La función $\\operatorname{arctg} x$ es la inversa de $f$ en $(0;\\ 2\\pi)$",
    ],
    answer: 1,
    steps: [
      {
        say: "La tangente no existe en −π/2 ni en π/2: el intervalo tiene que ser abierto.",
        tex: r`\operatorname{tg} x = \frac{\operatorname{sen} x}{\cos x},\quad \cos\frac{\pi}{2} = 0`,
      },
      {
        say: "En (−π/2; π/2) es estrictamente creciente y toma todos los valores reales: ahí su inversa es el arcotangente.",
        tex: r`\operatorname{arctg}(\operatorname{tg} x) = x,\quad x \in \left(-\tfrac{\pi}{2};\, \tfrac{\pi}{2}\right)`,
      },
    ],
  },
  {
    id: "c1x-dominio-log",
    lesson: "funciones-inversa",
    q: "Se considera la función $f(x) = \\ln(x^2 - x)$. ¿Cuál es su dominio?",
    options: [
      "$(0;\\ 1)$",
      "$[0;\\ 1]$",
      "$(-\\infty;\\ 0] \\cup [1;\\ +\\infty)$",
      "$(-\\infty;\\ 0) \\cup (1;\\ +\\infty)$",
    ],
    answer: 3,
    steps: [
      {
        say: "El logaritmo pide argumento positivo:",
        tex: r`x^2 - x = x(x - 1) > 0`,
      },
      {
        say: "El producto es positivo cuando los dos factores tienen el mismo signo, fuera de 0 y 1:",
        tex: r`x < 0\ \text{o}\ x > 1`,
      },
    ],
  },
  {
    id: "c1x-lagrange",
    lesson: "valor-medio",
    q: "Se considera la función $f(x) = \\frac{12}{x}$ en el intervalo $[1;\\ 4]$. ¿Cuál es el punto $c$ que predice el teorema del valor medio?",
    options: ["$x = 2$", "$x = 3$", "$x = 2$ y $x = -2$", "$x = 4$"],
    answer: 0,
    steps: [
      {
        say: "Pendiente de la secante entre los extremos:",
        tex: r`\frac{f(4) - f(1)}{4 - 1} = \frac{3 - 12}{3} = -3`,
      },
      {
        say: "La igualamos a la derivada y nos quedamos con el valor del intervalo:",
        tex: r`f'(c) = -\frac{12}{c^2} = -3 \Rightarrow c^2 = 4 \Rightarrow c = 2`,
      },
    ],
  },
  {
    id: "c1x-limite-log",
    lesson: "infinitesimos",
    q: "Se considera la función $f(x) = \\frac{3 \\operatorname{sen} 4x \\cos x}{\\ln(2x + 1)}$. ¿Qué afirmación es cierta?",
    options: [
      "La función no tiene límite en $0$ porque los límites laterales no coinciden",
      "La función no es continua en $0$ porque no tiene límite en $0$",
      "La función tiene límite en $0$ y el valor del límite es $6$",
      "La función es continua en $0$ porque tiene límite en $0$ y el valor del límite es $6$",
    ],
    answer: 2,
    steps: [
      {
        say: "Cambiamos los infinitésimos por sus equivalentes cuando x → 0:",
        tex: r`\operatorname{sen} 4x \sim 4x,\quad \ln(1 + 2x) \sim 2x`,
      },
      {
        say: "Simplificamos, y el coseno tiende a 1:",
        tex: r`\lim_{x \to 0} \frac{3 \cdot 4x \cos x}{2x} = 6`,
      },
    ],
  },
  {
    id: "c1x-curvatura",
    lesson: "representacion",
    q: "Se considera la función $f(x) = \\frac{1}{x - 1}$. ¿Qué afirmación es cierta?",
    options: [
      "La curvatura de $f$ no cambia en su dominio",
      "La curvatura de $f$ cambia en $1$ y por tanto $1$ es un punto de inflexión de $f$",
      "La curvatura de $f$ cambia en $1$ pero $f$ no tiene puntos de inflexión",
      "Ninguna de las respuestas anteriores es correcta",
    ],
    answer: 2,
    steps: [
      {
        say: "Calculamos la segunda derivada:",
        tex: r`f''(x) = \frac{2}{(x - 1)^3}`,
      },
      {
        say: "Es negativa a la izquierda de 1 y positiva a la derecha: la curvatura cambia al cruzar 1.",
        tex: r`x < 1:\ f'' < 0;\quad x > 1:\ f'' > 0`,
      },
      {
        say: "Pero 1 no está en el dominio, y un punto de inflexión tiene que ser un punto de la gráfica.",
        tex: r`f(1)\ \text{no existe}`,
      },
    ],
  },
  {
    id: "c1x-dominio-cociente",
    lesson: "funciones-inversa",
    q: "Se considera la función $f(x) = \\frac{\\sqrt{9 - x^2}}{x}$. ¿Cuál es su dominio?",
    options: [
      "$(-\\infty;\\ -3] \\cup [3;\\ +\\infty)$",
      "$(-\\infty;\\ -3) \\cup (3;\\ +\\infty)$",
      "$(-3;\\ 3) - \\{0\\}$",
      "$[-3;\\ 3] - \\{0\\}$",
    ],
    answer: 3,
    steps: [
      {
        say: "La raíz pide radicando mayor o igual que 0:",
        tex: r`9 - x^2 \ge 0 \iff -3 \le x \le 3`,
      },
      {
        say: "Y el denominador no puede valer 0:",
        tex: r`x \ne 0`,
      },
    ],
  },
  {
    id: "c1x-limite-seno-cuadrado",
    lesson: "infinitesimos",
    q: "Se considera la función $f(x) = \\frac{\\operatorname{sen}^2 x}{\\ln(x^2 + 1)}$. ¿Qué afirmación es cierta?",
    options: [
      "La función $f$ no tiene límite en $0$ porque los límites laterales son distintos",
      "La función $f$ no es continua en $0$ porque no tiene límite en $0$",
      "La función $f$ tiene límite en $0$ y el valor del límite es $1$",
      "La función $f$ es continua en $0$ porque tiene límite en $0$ y el valor del límite es $1$",
    ],
    answer: 2,
    steps: [
      {
        say: "Cambiamos los infinitésimos por sus equivalentes cuando x → 0:",
        tex: r`\operatorname{sen}^2 x \sim x^2,\quad \ln(1 + x^2) \sim x^2`,
      },
      {
        say: "Queda el cociente de dos x²:",
        tex: r`\lim_{x \to 0} \frac{x^2}{x^2} = 1`,
      },
    ],
  },
  {
    id: "c1x-raices-cubica",
    lesson: "continuidad",
    q: "Se considera el polinomio $p(x) = x^3 + 2x + 2$. ¿Cuántas raíces reales tiene?",
    options: [
      "$p$ tiene tres raíces reales",
      "$p$ tiene una única raíz real",
      "$p$ no tiene raíces reales",
      "$p$ tiene dos raíces reales",
    ],
    answer: 1,
    steps: [
      {
        say: "Cambia de signo entre −1 y 0: por Bolzano corta al menos una vez.",
        tex: r`p(-1) = -1 < 0,\quad p(0) = 2 > 0`,
      },
      {
        say: "Su derivada es siempre positiva: p crece y no puede cortar dos veces.",
        tex: r`p'(x) = 3x^2 + 2 > 0`,
      },
    ],
  },
];
