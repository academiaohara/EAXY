import type { TestQuestion } from "../types";

const r = String.raw;

/** Tema 1. Funciones de una variable: preguntas propias del tipo de las de los parciales. */
export const TEMA_1: TestQuestion[] = [
  {
    id: "c1-valor-absoluto",
    lesson: "numeros-reales",
    q: "¿Qué conjunto forman los números reales que cumplen $|x - 3| < 2$?",
    options: ["$[1;\\ 5]$", "$(-5;\\ 5)$", "$(1;\\ 5)$", "$(1;\\ 3)$"],
    answer: 2,
    steps: [
      {
        say: "El valor absoluto de una resta es una distancia: la desigualdad pide los x que están a menos de 2 del 3.",
        tex: r`|x - a| < \delta \iff a - \delta < x < a + \delta`,
      },
      {
        say: "Con a = 3 y radio 2 sale el entorno de centro 3. La desigualdad es estricta, así que los extremos no entran:",
        tex: r`3 - 2 < x < 3 + 2 \Rightarrow x \in (1;\,5)`,
      },
    ],
  },
  {
    id: "c1-acumulacion",
    lesson: "numeros-reales",
    q: "Sea $A = \\{1/n : n \\in \\mathbb{N}\\}$. ¿Qué afirmación es cierta?",
    options: [
      "$0$ es un punto interior de $A$",
      "$1$ es un punto de acumulación de $A$",
      "$0$ es punto de acumulación de $A$ y no está en $A$",
      "$A$ es cerrado porque contiene todos sus puntos",
    ],
    answer: 2,
    steps: [
      {
        say: "Los elementos de A se acercan a 0 tanto como queramos: en cualquier entorno de 0 hay infinitos de ellos.",
        tex: r`1,\ \tfrac{1}{2},\ \tfrac{1}{3},\ \tfrac{1}{4}\ \to 0`,
      },
      {
        say: "Eso es ser punto de acumulación. Y 0 no es de la forma 1/n, así que no está en A:",
        tex: r`(-\delta;\,\delta) \cap A \ \text{tiene infinitos puntos};\quad 0 \notin A`,
      },
    ],
  },
  {
    id: "c1-impar",
    lesson: "funciones-inversa",
    q: "¿Cuál de estas funciones es impar?",
    options: ["$f(x) = x^2 \\cos x$", "$f(x) = x \\cos x$", "$f(x) = e^{x} + e^{-x}$", "$f(x) = |x| + x^3$"],
    answer: 1,
    steps: [
      {
        say: "Una función es impar si al cambiar x por −x cambia de signo:",
        tex: r`f(-x) = -f(x)`,
      },
      {
        say: "En x cos x, la x cambia de signo y el coseno no, porque es par:",
        tex: r`f(-x) = (-x)\cos(-x) = -x\cos x = -f(x)`,
      },
    ],
  },
  {
    id: "c1-inyectiva",
    lesson: "funciones-inversa",
    q: "¿En qué intervalo es inyectiva $f(x) = (x - 2)^2$, de modo que se puede invertir?",
    options: ["$[0;\\ +\\infty)$", "$(-\\infty;\\ 3]$", "$[1;\\ 4]$", "$[2;\\ +\\infty)$"],
    answer: 3,
    steps: [
      {
        say: "La parábola tiene el vértice en x = 2: a cada lado del vértice toma los mismos valores.",
        tex: r`f(2 - h) = f(2 + h) = h^2`,
      },
      {
        say: "Para que cada valor venga de un solo x, nos quedamos con una rama, en la que es estrictamente monótona:",
        tex: r`x \ge 2 \Rightarrow f\ \text{creciente} \Rightarrow f^{-1}(y) = 2 + \sqrt{y}`,
      },
    ],
  },
  {
    id: "c1-arcoseno",
    lesson: "funciones-elementales",
    q: "¿Cuánto vale $\\operatorname{arcsen}\\left(\\operatorname{sen} \\frac{3\\pi}{4}\\right)$?",
    options: ["$\\frac{3\\pi}{4}$", "$\\frac{\\pi}{4}$", "$-\\frac{\\pi}{4}$", "$\\frac{5\\pi}{4}$"],
    answer: 1,
    steps: [
      {
        say: "Calculamos primero el seno:",
        tex: r`\operatorname{sen} \frac{3\pi}{4} = \frac{\sqrt{2}}{2}`,
      },
      {
        say: "El arcoseno devuelve el ángulo entre −π/2 y π/2 que tiene ese seno, y 3π/4 se sale de ese intervalo:",
        tex: r`\operatorname{arcsen} \frac{\sqrt{2}}{2} = \frac{\pi}{4}`,
      },
    ],
  },
  {
    id: "c1-hiperbolicas",
    lesson: "funciones-elementales",
    q: "¿Cuánto vale $\\cosh^2 x - \\operatorname{senh}^2 x$ para cualquier $x$?",
    options: ["$0$", "$-1$", "$\\cosh 2x$", "$1$"],
    answer: 3,
    steps: [
      {
        say: "Escribimos las dos funciones con exponenciales:",
        tex: r`\cosh x = \frac{e^{x} + e^{-x}}{2};\quad \operatorname{senh} x = \frac{e^{x} - e^{-x}}{2}`,
      },
      {
        say: "Restamos los cuadrados: los términos con e elevado a 2x se van y queda 4 entre 4:",
        tex: r`\frac{(e^{2x} + 2 + e^{-2x}) - (e^{2x} - 2 + e^{-2x})}{4} = \frac{4}{4} = 1`,
      },
    ],
  },
  {
    id: "c1-epsilon",
    lesson: "limite-epsilon-delta",
    q: "En la definición de $\\lim_{x \\to a} f(x) = L$, ¿qué se elige primero?",
    options: [
      "El $\\delta$, y después se busca un $\\varepsilon$ que sirva",
      "El $\\varepsilon$, y después se busca un $\\delta$ que sirva",
      "Los dos a la vez y del mismo tamaño",
      "El valor $f(a)$, que tiene que ser $L$",
    ],
    answer: 1,
    steps: [
      {
        say: "La definición empieza por «para todo ε»: el ε es la tolerancia que nos ponen, tan pequeña como quieran.",
        tex: r`\forall \varepsilon > 0\ \exists \delta > 0: 0 < |x - a| < \delta \Rightarrow |f(x) - L| < \varepsilon`,
      },
      {
        say: "Después buscamos un δ, que depende de ε. El valor f(a) no interviene: por eso se pide 0 < |x − a|.",
        tex: r`\delta = \delta(\varepsilon)`,
      },
    ],
  },
  {
    id: "c1-lateral",
    lesson: "limite-epsilon-delta",
    q: "¿Cuánto vale $\\lim_{x \\to 0^-} \\frac{|x|}{x}$?",
    options: ["$1$", "$0$", "No existe", "$-1$"],
    answer: 3,
    steps: [
      {
        say: "Por la izquierda de 0, x es negativo, y el valor absoluto de un negativo es su opuesto:",
        tex: r`x < 0 \Rightarrow |x| = -x`,
      },
      {
        say: "El cociente vale −1 en todos esos puntos, así que el límite lateral es −1:",
        tex: r`\frac{|x|}{x} = \frac{-x}{x} = -1`,
      },
    ],
  },
  {
    id: "c1-equivalente",
    lesson: "infinitesimos",
    q: "¿Qué infinitésimo es equivalente a $\\ln(1 + 3x^2)$ cuando $x \\to 0$?",
    options: ["$3x$", "$3x^2$", "$x^2$", "$9x^2$"],
    answer: 1,
    steps: [
      {
        say: "Usamos la equivalencia del logaritmo, que vale cuando lo de dentro tiende a 0:",
        tex: r`\ln(1 + u) \sim u \quad (u \to 0)`,
      },
      {
        say: "Aquí lo de dentro es 3x², que tiende a 0:",
        tex: r`u = 3x^2 \Rightarrow \ln(1 + 3x^2) \sim 3x^2`,
      },
    ],
  },
  {
    id: "c1-bolzano",
    lesson: "continuidad",
    q: "$f$ es continua en $[0;\\ 2]$, con $f(0) = 3$ y $f(2) = -1$. ¿Qué asegura el teorema de Bolzano?",
    options: [
      "Que $f$ se anula exactamente una vez en $(0;\\ 2)$",
      "Que $f$ es decreciente en $[0;\\ 2]$",
      "Que $f$ alcanza el valor $4$ en $(0;\\ 2)$",
      "Que $f$ se anula al menos una vez en $(0;\\ 2)$",
    ],
    answer: 3,
    steps: [
      {
        say: "Se cumplen las hipótesis: f es continua en el intervalo cerrado y cambia de signo en los extremos.",
        tex: r`f(0)\,f(2) = 3 \cdot (-1) < 0`,
      },
      {
        say: "Bolzano asegura un c en el abierto donde f vale 0, pero no dice cuántos hay:",
        tex: r`\exists\, c \in (0;\,2): f(c) = 0`,
      },
    ],
  },
  {
    id: "c1-weierstrass",
    lesson: "continuidad",
    q: "¿Cuál de estas funciones no alcanza un valor máximo en el intervalo indicado?",
    options: [
      "$f(x) = x^2$ en $[-1;\\ 2]$",
      "$f(x) = 1/x$ en $(0;\\ 1]$",
      "$f(x) = \\operatorname{sen} x$ en $[0;\\ \\pi]$",
      "$f(x) = e^{-x}$ en $[0;\\ 5]$",
    ],
    answer: 1,
    steps: [
      {
        say: "Por Weierstrass, una función continua en un intervalo cerrado y acotado alcanza máximo y mínimo. Las otras tres cumplen esas hipótesis.",
        tex: r`f\ \text{continua en}\ [a;\,b] \Rightarrow \exists \max,\ \min`,
      },
      {
        say: "En (0; 1] el intervalo no es cerrado y 1/x crece sin límite al acercarse a 0:",
        tex: r`\lim_{x \to 0^+} \frac{1}{x} = +\infty`,
      },
    ],
  },
  {
    id: "c1-pico",
    lesson: "derivada",
    q: "¿En qué punto es $f(x) = |x - 1|$ continua pero no derivable?",
    options: ["$x = 1$", "$x = 0$", "$x = -1$", "$x = 2$"],
    answer: 0,
    steps: [
      {
        say: "El valor absoluto cambia de fórmula donde se anula lo de dentro, en x = 1, y ahí es continua:",
        tex: r`\lim_{x \to 1} |x - 1| = 0 = f(1)`,
      },
      {
        say: "Las derivadas laterales en 1 no coinciden: la gráfica hace un pico.",
        tex: r`f'(1^-) = -1 \ne 1 = f'(1^+)`,
      },
    ],
  },
  {
    id: "c1-arcotangente",
    lesson: "reglas-derivacion",
    q: "¿Cuál es la derivada de $f(x) = \\operatorname{arctg}(2x)$?",
    options: ["$\\frac{1}{1 + 4x^2}$", "$\\frac{2}{1 + 2x^2}$", "$\\frac{2}{1 + 4x^2}$", "$\\frac{2}{\\sqrt{1 - 4x^2}}$"],
    answer: 2,
    steps: [
      {
        say: "Recordamos la derivada de la arcotangente:",
        tex: r`(\operatorname{arctg} u)' = \frac{u'}{1 + u^2}`,
      },
      {
        say: "Con u = 2x, la regla de la cadena multiplica por u′ = 2 y el cuadrado es 4x²:",
        tex: r`f'(x) = \frac{2}{1 + (2x)^2} = \frac{2}{1 + 4x^2}`,
      },
    ],
  },
  {
    id: "c1-valor-medio",
    lesson: "valor-medio",
    q: "¿Qué punto $c$ da el teorema del valor medio para $f(x) = x^3 - x$ en $[0;\\ 2]$?",
    options: ["$c = 1$", "$c = \\frac{1}{\\sqrt{3}}$", "$c = \\sqrt{3}$", "$c = \\frac{2}{\\sqrt{3}}$"],
    answer: 3,
    steps: [
      {
        say: "Calculamos la pendiente de la secante entre los extremos:",
        tex: r`\frac{f(2) - f(0)}{2 - 0} = \frac{6 - 0}{2} = 3`,
      },
      {
        say: "Igualamos la derivada a esa pendiente y nos quedamos con la raíz que está en (0; 2):",
        tex: r`3c^2 - 1 = 3 \Rightarrow c^2 = \frac{4}{3} \Rightarrow c = \frac{2}{\sqrt{3}} \approx 1{,}15`,
      },
    ],
  },
  {
    id: "c1-lhopital",
    lesson: "valor-medio",
    q: "¿Cuánto vale $\\lim_{x \\to 0} \\frac{x - \\operatorname{sen} x}{x^3}$?",
    options: ["$\\frac{1}{6}$", "$0$", "$\\frac{1}{3}$", "$\\frac{1}{2}$"],
    answer: 0,
    steps: [
      {
        say: "Es 0/0. Aplicamos la regla de L'Hopital: sigue siendo 0/0, así que la aplicamos otra vez.",
        tex: r`\lim_{x \to 0} \frac{1 - \cos x}{3x^2} = \lim_{x \to 0} \frac{\operatorname{sen} x}{6x}`,
      },
      {
        say: "Como sen x entre x tiende a 1, el límite es 1 entre 6:",
        tex: r`\lim_{x \to 0} \frac{\operatorname{sen} x}{6x} = \frac{1}{6}`,
      },
    ],
  },
  {
    id: "c1-taylor",
    lesson: "taylor",
    q: "¿Cuál es el polinomio de Taylor de grado 2 de $f(x) = e^{x}\\cos x$ en $x_0 = 0$?",
    options: ["$1 + x + x^2$", "$1 + x$", "$1 + x - x^2$", "$1 + x + \\frac{x^2}{2}$"],
    answer: 1,
    steps: [
      {
        say: "Escribimos los desarrollos de grado 2 de los dos factores:",
        tex: r`e^{x} = 1 + x + \frac{x^2}{2};\quad \cos x = 1 - \frac{x^2}{2}`,
      },
      {
        say: "Multiplicamos y nos quedamos hasta grado 2: los dos términos en x² se cancelan.",
        tex: r`1 + x + \frac{x^2}{2} - \frac{x^2}{2} = 1 + x`,
      },
    ],
  },
  {
    id: "c1-resto",
    lesson: "taylor",
    q: "Se aproxima $\\operatorname{sen} 0{,}5$ con el polinomio de Taylor de grado 3 en $0$. ¿Qué cota del error da el resto de Lagrange?",
    options: ["$0{,}0208$", "$0{,}0625$", "$0{,}1250$", "$0{,}0026$"],
    answer: 3,
    steps: [
      {
        say: "El resto de grado 3 usa la derivada cuarta en un punto c entre 0 y 0,5. La del seno es otra vez el seno, que no pasa de 1:",
        tex: r`|R_3(x)| = \frac{|\operatorname{sen} c|}{4!}\,|x|^4 \le \frac{|x|^4}{24}`,
      },
      {
        say: "Sustituimos x = 0,5:",
        tex: r`\frac{0{,}5^4}{24} = \frac{0{,}0625}{24} \approx 0{,}0026`,
      },
    ],
  },
  {
    id: "c1-segunda",
    lesson: "extremos-optimizacion",
    q: "Se sabe que $f'(a) = 0$ y $f''(a) = -3$. ¿Qué tiene $f$ en $x = a$?",
    options: ["Un mínimo relativo", "Un punto de inflexión", "Un máximo relativo", "Nada seguro sin $f'''(a)$"],
    answer: 2,
    steps: [
      {
        say: "La derivada se anula: la tangente es horizontal en a, es un punto crítico.",
        tex: r`f'(a) = 0`,
      },
      {
        say: "La segunda derivada negativa dice que f′ decrece: pasa de positiva a negativa, así que f sube y luego baja.",
        tex: r`f''(a) < 0 \Rightarrow \text{máximo relativo}`,
      },
    ],
  },
  {
    id: "c1-rectangulo",
    lesson: "extremos-optimizacion",
    q: "De todos los rectángulos de perímetro $20$, ¿cuál tiene el área máxima?",
    options: ["El de lados $4$ y $6$", "El de lados $2$ y $8$", "El de lados $5$ y $5$", "El de lados $3$ y $7$"],
    answer: 2,
    steps: [
      {
        say: "Si un lado mide x, el otro mide 10 − x, porque la mitad del perímetro es 10:",
        tex: r`A(x) = x\,(10 - x) = 10x - x^2`,
      },
      {
        say: "Derivamos e igualamos a cero; la segunda derivada es −2, así que es un máximo:",
        tex: r`A'(x) = 10 - 2x = 0 \Rightarrow x = 5`,
      },
    ],
  },
  {
    id: "c1-inflexion",
    lesson: "representacion",
    q: "¿En qué puntos tiene $f(x) = x^4 - 6x^2$ sus puntos de inflexión?",
    options: ["$x = 0$", "$x = \\pm\\sqrt{3}$", "$x = \\pm\\sqrt{6}$", "$x = \\pm 1$"],
    answer: 3,
    steps: [
      {
        say: "Los candidatos anulan la segunda derivada:",
        tex: r`f''(x) = 12x^2 - 12 = 0 \Rightarrow x = \pm 1`,
      },
      {
        say: "La segunda derivada cambia de signo en los dos: positiva fuera de (−1; 1) y negativa dentro. Cambia la curvatura.",
        tex: r`f'' > 0\ \text{(convexa)} \to f'' < 0\ \text{(cóncava)} \to f'' > 0`,
      },
    ],
  },
  {
    id: "c1-oblicua",
    lesson: "representacion",
    q: "¿Qué asíntota oblicua tiene $f(x) = \\frac{2x^2 + x}{x - 1}$?",
    options: ["$y = 2x + 1$", "$y = 2x + 3$", "$y = x + 3$", "$y = 2x - 3$"],
    answer: 1,
    steps: [
      {
        say: "La pendiente es el límite de f(x) entre x:",
        tex: r`m = \lim_{x \to \infty} \frac{2x^2 + x}{x^2 - x} = 2`,
      },
      {
        say: "La ordenada en el origen es el límite de f(x) − 2x:",
        tex: r`n = \lim_{x \to \infty} \frac{2x^2 + x - 2x^2 + 2x}{x - 1} = \lim_{x \to \infty} \frac{3x}{x - 1} = 3`,
      },
    ],
  },
];
