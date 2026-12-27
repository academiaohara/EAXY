import type { TestQuestion } from "../types";

const r = String.raw;

/**
 * Tema 1. Números reales y complejos: preguntas del tipo de las de los parciales. Las de verdadero o falso de examen se
 * plantean como «¿Cuál de estas afirmaciones es cierta?», con la justificación en los pasos.
 */
export const TEMA_1: TestQuestion[] = [
  {
    id: "a1-dos-abs",
    lesson: "reales-valor-absoluto",
    q: "¿Qué conjunto de números reales cumple $|x + 1| + |x - 4| > 7$?",
    options: ["$(-\\infty;\\ -2) \\cup (5;\\ +\\infty)$", "$(-2;\\ 5)$", "$(-\\infty;\\ -1) \\cup (4;\\ +\\infty)$", "Todos los números reales"],
    answer: 0,
    steps: [
      { say: "La suma es la distancia de x a −1 más la distancia de x a 4. Entre −1 y 4 esas distancias suman siempre 5:", tex: r`-1 \le x \le 4:\ (x + 1) + (4 - x) = 5 \le 7` },
      { say: "Fuera de ese tramo quitamos las barras con su signo y despejamos:", tex: r`x < -1:\ 3 - 2x > 7 \Rightarrow x < -2;\quad x > 4:\ 2x - 3 > 7 \Rightarrow x > 5` },
    ],
  },
  {
    id: "a1-triangular",
    lesson: "reales-valor-absoluto",
    q: "¿Cuál de estas afirmaciones es cierta para todos los números reales $x$ e $y$?",
    options: ["$|x + y| = |x| + |y|$", "$|x + y| \\le |x| + |y|$", "$|x - y| = |x| - |y|$", "$|x\\,y| \\le |x| + |y|$"],
    answer: 1,
    steps: [
      { say: "Si x e y tienen el mismo signo, la suma no se compensa y hay igualdad; si tienen signos distintos, se restan:", tex: r`|3 + (-5)| = 2 \le 3 + 5` },
      { say: "Por eso, en general, solo se puede asegurar la desigualdad triangular:", tex: r`|x + y| \le |x| + |y|` },
    ],
  },
  {
    id: "a1-producto",
    lesson: "forma-binomica",
    q: "¿Cuánto vale $(2 + 3i)(1 - i)$?",
    options: ["$2 - 3i$", "$5 + i$", "$-1 + i$", "$5 - i$"],
    answer: 1,
    steps: [
      { say: "Multiplicamos término a término, como dos binomios:", tex: r`(2 + 3i)(1 - i) = 2 - 2i + 3i - 3i^2` },
      { say: "Como i² = −1, el último término pasa a la parte real con el signo cambiado:", tex: r`2 + 3 + (3 - 2)\,i = 5 + i` },
    ],
  },
  {
    id: "a1-potencia-i",
    lesson: "forma-binomica",
    q: "¿Cuánto vale $i^{2027}$?",
    options: ["$i$", "$-1$", "$-i$", "$1$"],
    answer: 2,
    steps: [
      { say: "Las potencias de i se repiten cada cuatro, porque i elevado a 4 es 1. Dividimos el exponente entre 4:", tex: r`2027 = 4 \cdot 506 + 3` },
      { say: "Solo cuenta el resto:", tex: r`i^{2027} = (i^4)^{506}\,i^3 = i^3 = -i` },
    ],
  },
  {
    id: "a1-cociente",
    lesson: "forma-binomica",
    q: "¿Cuánto vale $\\dfrac{1 - i}{1 + i}$?",
    options: ["$-i$", "$i$", "$1$", "$-1 - i$"],
    answer: 0,
    steps: [
      { say: "Multiplicamos arriba y abajo por el conjugado del denominador, 1 − i:", tex: r`\frac{(1 - i)(1 - i)}{(1 + i)(1 - i)} = \frac{(1 - i)^2}{2}` },
      { say: "Desarrollamos el cuadrado con i² = −1:", tex: r`\frac{1 - 2i + i^2}{2} = \frac{-2i}{2} = -i` },
    ],
  },
  {
    id: "a1-argumento",
    lesson: "modulo-argumento",
    q: "¿Cuál es el argumento principal, en $(-\\pi;\\ \\pi]$, de $z = -1 - i$?",
    options: ["$\\dfrac{\\pi}{4}$", "$\\dfrac{5\\pi}{4}$", "$-\\dfrac{3\\pi}{4}$", "$\\dfrac{3\\pi}{4}$"],
    answer: 2,
    steps: [
      { say: "La arcotangente de b/a da π/4, pero z tiene las dos partes negativas: está en el tercer cuadrante.", tex: r`\operatorname{arctg}\frac{-1}{-1} = \frac{\pi}{4}` },
      { say: "Restamos π para pasar al tercer cuadrante sin salir de (−π; π]:", tex: r`\frac{\pi}{4} - \pi = -\frac{3\pi}{4}` },
    ],
  },
  {
    id: "a1-exponencial",
    lesson: "modulo-argumento",
    q: "¿Cuál es la forma exponencial de $z = -1 + \\sqrt{3}\\,i$?",
    options: ["$2\\,e^{-i\\pi/3}$", "$2\\,e^{2\\pi i/3}$", "$\\sqrt{2}\\,e^{2\\pi i/3}$", "$2\\,e^{i\\pi/3}$"],
    answer: 1,
    steps: [
      { say: "Calculamos el módulo con Pitágoras:", tex: r`|z| = \sqrt{1 + 3} = 2` },
      { say: "z está en el segundo cuadrante: a la arcotangente, que da −π/3, le sumamos π.", tex: r`-\frac{\pi}{3} + \pi = \frac{2\pi}{3}` },
    ],
  },
  {
    id: "a1-moivre",
    lesson: "producto-potencias",
    q: "¿Cuánto vale $(1 + i)^{10}$?",
    options: ["$-32$", "$32$", "$-32i$", "$32i$"],
    answer: 3,
    steps: [
      { say: "Pasamos la base a forma exponencial y aplicamos De Moivre:", tex: r`(\sqrt{2}\,e^{i\pi/4})^{10} = 32\,e^{10\pi i/4}` },
      { say: "Quitamos una vuelta entera al ángulo: 10π/4 = 5π/2, que es π/2 más 2π.", tex: r`32\,e^{i\pi/2} = 32i` },
    ],
  },
  {
    id: "a1-por-2i",
    lesson: "producto-potencias",
    q: "¿Qué le hace a un punto del plano complejo multiplicarlo por $2i$?",
    options: [
      "Lo gira $\\pi/2$ en sentido antihorario y duplica su distancia al origen",
      "Lo gira $\\pi$ y duplica su distancia al origen",
      "Lo refleja respecto del eje real",
      "Lo gira $\\pi/2$ en sentido horario y duplica su distancia al origen",
    ],
    answer: 0,
    steps: [
      { say: "Escribimos 2i en forma exponencial: módulo 2 y argumento π/2.", tex: r`2i = 2\,e^{i\pi/2}` },
      { say: "Al multiplicar, los módulos se multiplican y los argumentos se suman:", tex: r`2\,e^{i\pi/2} \cdot r\,e^{i\theta} = 2r\,e^{i(\theta + \pi/2)}` },
    ],
  },
  {
    id: "a1-inverso",
    lesson: "producto-potencias",
    q: "Para un complejo $z \\ne 0$, ¿cuál de estas afirmaciones es cierta?",
    options: [
      "$\\dfrac{1}{z} = \\overline{z}$ siempre",
      "$\\dfrac{1}{z} = \\dfrac{\\overline{z}}{|z|^2}$",
      "$1/z$ tiene el mismo argumento que $z$",
      "$1/z$ tiene el mismo módulo que $z$",
    ],
    answer: 1,
    steps: [
      { say: "Multiplicamos arriba y abajo por el conjugado de z: abajo queda el módulo al cuadrado.", tex: r`\frac{1}{z} = \frac{\overline{z}}{z\,\overline{z}} = \frac{\overline{z}}{|z|^2}` },
      { say: "En forma exponencial se ve igual: el inverso tiene módulo 1/r y argumento −θ.", tex: r`\frac{1}{r\,e^{i\theta}} = \frac{1}{r}\,e^{-i\theta}` },
    ],
  },
  {
    id: "a1-raices-cuartas",
    lesson: "raices-n-esimas",
    q: "¿Cuál de estas afirmaciones es cierta?",
    options: [
      "Un complejo no nulo tiene exactamente tres raíces cuartas",
      "Las raíces cúbicas de $8$ son todas reales",
      "Las raíces cuartas de cualquier complejo no nulo suman $0$",
      "Las raíces cuadradas de $i$ son $i$ y $-i$",
    ],
    answer: 2,
    steps: [
      { say: "Las raíces cuartas de un complejo no nulo son cuatro y forman un cuadrado centrado en el origen:", tex: r`w_k = w_0\,e^{ik\pi/2},\ k = 0, 1, 2, 3` },
      { say: "Cada raíz tiene su opuesta, girada π, así que se anulan de dos en dos:", tex: r`w_0 + i\,w_0 - w_0 - i\,w_0 = 0` },
    ],
  },
  {
    id: "a1-cubicas",
    lesson: "raices-n-esimas",
    q: "¿Cuáles son las raíces cúbicas de $-8$?",
    options: ["Solo $-2$", "$-2$ y $1 \\pm \\sqrt{3}\\,i$", "$2$ y $-1 \\pm \\sqrt{3}\\,i$", "$\\pm 2$ y $2i$"],
    answer: 1,
    steps: [
      { say: "Escribimos −8 en forma exponencial y aplicamos la fórmula de las raíces:", tex: r`-8 = 8\,e^{i\pi} \Rightarrow w_k = 2\,e^{i(\pi + 2k\pi)/3}` },
      { say: "Los ángulos son π/3, π y −π/3: una raíz real y dos conjugadas.", tex: r`2\,e^{\pm i\pi/3} = 1 \pm \sqrt{3}\,i,\quad 2\,e^{i\pi} = -2` },
    ],
  },
  {
    id: "a1-imaginario-puro",
    lesson: "real-imaginario-regiones",
    q: "Sean $z_1 = 1 - 3i$ y $z_2 = a + 2i$, con $a$ real. ¿Para qué valor de $a$ es $z_1 / z_2$ imaginario puro?",
    options: ["$a = -6$", "$a = -\\dfrac{2}{3}$", "$a = \\dfrac{3}{2}$", "$a = 6$"],
    answer: 3,
    steps: [
      { say: "Multiplicamos arriba y abajo por el conjugado de z₂ y nos quedamos con la parte real del numerador:", tex: r`(1 - 3i)(a - 2i) = (a - 6) - (2 + 3a)\,i` },
      { say: "Para que el cociente sea imaginario puro anulamos esa parte real:", tex: r`a - 6 = 0 \Rightarrow a = 6` },
    ],
  },
  {
    id: "a1-circunferencia",
    lesson: "real-imaginario-regiones",
    q: "¿Qué conjunto del plano complejo describe $|z - 1 + i| = 2$?",
    options: [
      "La circunferencia de centro $-1 + i$ y radio $2$",
      "La circunferencia de centro $1 - i$ y radio $4$",
      "La circunferencia de centro $1 - i$ y radio $2$",
      "El círculo de centro $1 - i$ y radio $2$, con su interior",
    ],
    answer: 2,
    steps: [
      { say: "Escribimos lo de dentro como una resta: la distancia se mide a 1 − i.", tex: r`|z - 1 + i| = |z - (1 - i)|` },
      { say: "Los puntos a distancia 2 de un centro forman una circunferencia, sin el interior:", tex: r`|z - c| = r` },
    ],
  },
  {
    id: "a1-grado-impar",
    lesson: "polinomios-reales",
    q: "Para polinomios con coeficientes reales, ¿cuál de estas afirmaciones es cierta?",
    options: [
      "Si el grado es impar, el número de raíces reales es par",
      "Si el grado es impar, tiene al menos una raíz real",
      "Si es de grado $4$, tiene al menos una raíz real",
      "Si tiene la raíz $2 + i$, su grado es impar",
    ],
    answer: 1,
    steps: [
      { say: "Con coeficientes reales, las raíces no reales van en parejas conjugadas: son un número par.", tex: r`z,\ \overline{z}` },
      { say: "Si el grado es impar, quedan un número impar de raíces para ser reales: al menos una.", tex: r`n\ \text{impar} \Rightarrow n - 2k \ge 1` },
    ],
  },
  {
    id: "a1-polinomio-i",
    lesson: "polinomios-reales",
    q: "¿Cuál de estos polinomios de grado 3, con coeficientes reales, tiene la raíz $i$ y cumple $p(0) = -5$?",
    options: ["$(x^2 + 1)(x + 5)$", "$x^3 + x - 5$", "$(x - i)(x^2 - 5)$", "$x^3 - 5x^2 + x - 5$"],
    answer: 3,
    steps: [
      { say: "Si i es raíz y los coeficientes son reales, también lo es −i: el polinomio lleva el factor x² + 1.", tex: r`(x - i)(x + i) = x^2 + 1` },
      { say: "Con la tercera raíz 5 y coeficiente principal 1 se cumple p(0) = −5:", tex: r`(x^2 + 1)(x - 5) = x^3 - 5x^2 + x - 5` },
    ],
  },
];
