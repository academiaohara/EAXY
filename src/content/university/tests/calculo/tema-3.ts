import type { TestQuestion } from "../types";

const r = String.raw;

/** Tema 3. Sucesiones y series: preguntas propias del tipo de las de los exámenes. */
export const TEMA_3: TestQuestion[] = [
  {
    id: "c3-limite-def",
    lesson: "sucesiones-limite",
    q: "Para $a_n = \\frac{n + 1}{n}$ y $\\varepsilon = 0{,}05$, ¿cuál es el menor $n_0$ tal que $|a_n - 1| < \\varepsilon$ para todo $n > n_0$?",
    options: ["$19$", "$20$", "$21$", "$5$"],
    answer: 1,
    steps: [
      { say: "La distancia de cada término al límite es 1/n:", tex: r`\left|\frac{n + 1}{n} - 1\right| = \frac{1}{n}` },
      { say: "Despejamos n de la desigualdad:", tex: r`\frac{1}{n} < 0{,}05 \Rightarrow n > 20` },
    ],
  },
  {
    id: "c3-oscilante",
    lesson: "sucesiones-limite",
    q: "¿Qué comportamiento tiene la sucesión $a_n = (-1)^n \\frac{n}{n + 1}$?",
    options: ["Converge a $1$", "Converge a $0$", "Oscila sin límite", "Diverge a $+\\infty$"],
    answer: 2,
    steps: [
      { say: "Los términos pares se acercan a 1:", tex: r`a_{2k} = \frac{2k}{2k + 1} \to 1` },
      { say: "Los impares se acercan a −1; como el límite sería único, no hay límite.", tex: r`a_{2k + 1} = -\frac{2k + 1}{2k + 2} \to -1` },
    ],
  },
  {
    id: "c3-monotona",
    lesson: "monotonas-acotadas",
    q: "Si $\\{a_n\\}$ es creciente y $a_n \\le 5$ para todo $n$, ¿qué se puede asegurar?",
    options: ["Converge, con límite $l \\le 5$", "Converge, con límite $l = 5$", "Puede oscilar sin límite", "Puede diverger a $+\\infty$"],
    answer: 0,
    steps: [
      { say: "Una sucesión monótona y acotada converge:", tex: r`a_n \le a_{n + 1},\ a_n \le 5 \Rightarrow a_n \to l` },
      { say: "El límite no puede pasar la cota, pero puede quedarse por debajo: 2 − 1/n crece, no pasa de 5 y tiende a 2.", tex: r`l \le 5` },
    ],
  },
  {
    id: "c3-recurrente",
    lesson: "monotonas-acotadas",
    q: "Si $a_1 = 1$ y $a_{n + 1} = \\sqrt{3 a_n}$, que converge, ¿cuál es su límite?",
    options: ["$1$", "$9$", "$0$", "$3$"],
    answer: 3,
    steps: [
      { say: "Pasamos al límite en la recurrencia:", tex: r`l = \sqrt{3l} \Rightarrow l^2 = 3l` },
      { say: "Salen 0 y 3; la sucesión empieza en 1 y crece, así que no puede tender a 0.", tex: r`l = 3` },
    ],
  },
  {
    id: "c3-numero-e",
    lesson: "limites-sucesiones",
    q: "¿Cuánto vale $\\lim\\limits_{n \\to \\infty} \\left(1 + \\frac{1}{2n}\\right)^{n}$?",
    options: ["$e^2$", "$\\sqrt{e}$", "$1$", "$e$"],
    answer: 1,
    steps: [
      { say: "Es una indeterminación 1 elevado a infinito: usamos la fórmula del número e.", tex: r`\lim a_n^{\,b_n} = e^{\lim b_n (a_n - 1)}` },
      { say: "El exponente es n por 1/(2n), que vale 1/2:", tex: r`e^{1/2} = \sqrt{e}` },
    ],
  },
  {
    id: "c3-stolz",
    lesson: "limites-sucesiones",
    q: "¿Cuánto vale $\\lim\\limits_{n \\to \\infty} \\frac{1 + 2 + \\cdots + n}{n^2}$?",
    options: ["$1$", "$\\frac{1}{3}$", "$\\frac{1}{2}$", "$2$"],
    answer: 2,
    steps: [
      { say: "Aplicamos Stolz: la diferencia de dos numeradores seguidos es n, y la de los denominadores, 2n − 1.", tex: r`\frac{n}{n^2 - (n - 1)^2} = \frac{n}{2n - 1}` },
      { say: "Pasamos al límite comparando los términos de grado 1:", tex: r`\frac{n}{2n - 1} \to \frac{1}{2}` },
    ],
  },
  {
    id: "c3-condicion",
    lesson: "series-geometricas",
    q: "Si $\\lim a_n = 0$, ¿qué se puede asegurar de la serie $\\sum a_n$?",
    options: ["Que converge siempre", "Que suma exactamente 0", "Que diverge siempre", "Que puede converger o diverger"],
    answer: 3,
    steps: [
      { say: "La condición es necesaria: si la serie converge, el término tiende a 0; pero no al revés.", tex: r`\sum a_n\ \text{converge} \Rightarrow a_n \to 0` },
      { say: "Con el término tendiendo a 0 hay de los dos casos:", tex: r`\sum \frac{1}{n^2}\ \text{converge};\ \sum \frac{1}{n}\ \text{diverge}` },
    ],
  },
  {
    id: "c3-geometrica",
    lesson: "series-geometricas",
    q: "¿Cuánto vale $\\sum_{n = 2}^{\\infty} \\left(\\frac{1}{3}\\right)^{n}$?",
    options: ["$\\frac{1}{6}$", "$\\frac{3}{2}$", "$\\frac{1}{2}$", "$\\frac{1}{9}$"],
    answer: 0,
    steps: [
      { say: "Es geométrica de razón 1/3; su primer término es el de n = 2:", tex: r`a_2 = \frac{1}{9}` },
      { say: "Dividimos el primer término entre 1 − r:", tex: r`\frac{1/9}{2/3} = \frac{1}{6}` },
    ],
  },
  {
    id: "c3-armonica",
    lesson: "terminos-positivos",
    q: "¿Para qué valores de $p$ converge $\\sum_{n = 1}^{\\infty} \\frac{1}{n^{p}}$?",
    options: ["$p > 0$", "$p \\ge 1$", "$p > 1$", "$p < 1$"],
    answer: 2,
    steps: [
      { say: "Por el criterio de la integral, tiene el carácter de la integral de 1/x elevado a p desde 1:", tex: r`\int_1^{+\infty} \frac{dx}{x^p}` },
      { say: "Esa integral converge justo si p > 1; con p = 1 es la armónica, que diverge.", tex: r`p > 1` },
    ],
  },
  {
    id: "c3-comparacion",
    lesson: "terminos-positivos",
    q: "¿Qué carácter tiene $\\sum_{n = 1}^{\\infty} \\frac{\\sqrt{n}}{n^2 + 1}$?",
    options: [
      "Divergente: se compara con $\\sum n^{-1/2}$",
      "Convergente: se compara con $\\sum n^{-3/2}$",
      "Divergente: se compara con $\\sum n^{-1}$",
      "Convergente: se compara con $\\sum n^{-5/2}$",
    ],
    answer: 1,
    steps: [
      { say: "Las potencias dominantes dan n elevado a 1/2 entre n², es decir, 1/n elevado a 3/2:", tex: r`\frac{\sqrt{n}}{n^2 + 1} \approx \frac{1}{n^{3/2}}` },
      { say: "El cociente con esa serie tiende a 1 y 3/2 > 1: converge.", tex: r`\lim \frac{\sqrt{n}\,n^{3/2}}{n^2 + 1} = 1` },
    ],
  },
  {
    id: "c3-cociente",
    lesson: "cociente-raiz",
    q: "¿Qué límite da el criterio del cociente para $\\sum \\frac{2^{n}}{n!}$, y qué concluye?",
    options: ["$2$: diverge", "$1$: no decide", "$\\frac{1}{2}$: converge", "$0$: converge"],
    answer: 3,
    steps: [
      { say: "Dividimos un término entre el anterior y simplificamos:", tex: r`\frac{2^{n + 1}}{(n + 1)!} \cdot \frac{n!}{2^n} = \frac{2}{n + 1}` },
      { say: "El límite es 0, menor que 1:", tex: r`\frac{2}{n + 1} \to 0` },
    ],
  },
  {
    id: "c3-raiz",
    lesson: "cociente-raiz",
    q: "¿Qué carácter tiene $\\sum \\left(\\frac{2n + 1}{n + 3}\\right)^{n}$?",
    options: [
      "Divergente: la raíz tiende a $2$",
      "Convergente: la raíz tiende a $\\frac{1}{2}$",
      "No se sabe: la raíz tiende a $1$",
      "Convergente: la raíz tiende a $0$",
    ],
    answer: 0,
    steps: [
      { say: "Todo está elevado a n: la raíz n-ésima deja la base.", tex: r`\sqrt[n]{a_n} = \frac{2n + 1}{n + 3}` },
      { say: "Su límite es 2, mayor que 1: diverge.", tex: r`\frac{2n + 1}{n + 3} \to 2` },
    ],
  },
  {
    id: "c3-leibniz",
    lesson: "alternadas",
    q: "¿Qué se puede decir de la serie $\\sum_{n = 1}^{\\infty} \\frac{(-1)^{n}}{n}$?",
    options: ["Converge absolutamente", "Diverge, como la armónica", "Converge, pero no absolutamente", "Oscila sin límite"],
    answer: 2,
    steps: [
      { say: "Sin signos es la armónica, que diverge: no converge absolutamente.", tex: r`\sum \frac{1}{n}` },
      { say: "Es alternada y 1/n decrece hacia 0: por Leibniz converge.", tex: r`\frac{1}{n + 1} < \frac{1}{n},\quad \frac{1}{n} \to 0` },
    ],
  },
  {
    id: "c3-error",
    lesson: "alternadas",
    q: "¿Cuántos términos de $\\sum_{n = 1}^{\\infty} \\frac{(-1)^{n + 1}}{n^2}$ hay que sumar como mínimo para que la cota de Leibniz del error sea menor que $0{,}01$?",
    options: ["$10$", "$100$", "$9$", "$11$"],
    answer: 0,
    steps: [
      { say: "La cota del error es el primer término que no se suma:", tex: r`|S - S_n| < \frac{1}{(n + 1)^2}` },
      { say: "Despejamos n:", tex: r`\frac{1}{(n + 1)^2} < 0{,}01 \Rightarrow n + 1 > 10` },
    ],
  },
  {
    id: "c3-radio",
    lesson: "series-potencias",
    q: "¿Cuál es el radio de convergencia de $\\sum \\frac{n\\,x^{n}}{5^{n}}$?",
    options: ["$\\frac{1}{5}$", "$1$", "$5$", "$25$"],
    answer: 2,
    steps: [
      { say: "Calculamos L con la raíz n-ésima de los coeficientes; la de n tiende a 1:", tex: r`\sqrt[n]{\frac{n}{5^n}} = \frac{\sqrt[n]{n}}{5} \to \frac{1}{5}` },
      { say: "El radio es el inverso de L:", tex: r`R = \frac{1}{L} = 5` },
    ],
  },
  {
    id: "c3-extremos",
    lesson: "series-potencias",
    q: "¿Cuál es el intervalo de convergencia de $\\sum_{n = 1}^{\\infty} \\frac{x^{n}}{n}$?",
    options: ["$(-1;\\ 1]$", "$[-1;\\ 1)$", "$(-1;\\ 1)$", "$[-1;\\ 1]$"],
    answer: 1,
    steps: [
      { say: "El radio es 1, porque la raíz n-ésima de 1/n tiende a 1:", tex: r`R = 1` },
      { say: "En x = 1 queda la armónica, que diverge; en x = −1, una alternada que converge por Leibniz.", tex: r`x = -1:\ \sum \frac{(-1)^n}{n}` },
    ],
  },
  {
    id: "c3-coeficiente",
    lesson: "series-taylor",
    q: "Si $f(x) = \\sum a_n x^n$ con radio positivo, ¿cuánto vale $a_3$?",
    options: ["$f'''(0)$", "$\\frac{f'''(0)}{3}$", "$\\frac{f(0)}{6}$", "$\\frac{f'''(0)}{6}$"],
    answer: 3,
    steps: [
      { say: "Derivamos tres veces la serie: los términos de grado menor que 3 desaparecen.", tex: r`f'''(x) = 3 \cdot 2 \cdot 1\,a_3 + \cdots` },
      { say: "En x = 0 solo queda ese término:", tex: r`f'''(0) = 3!\,a_3 \Rightarrow a_3 = \frac{f'''(0)}{6}` },
    ],
  },
  {
    id: "c3-desarrollo",
    lesson: "series-taylor",
    q: "¿Cuál es el desarrollo de $\\frac{1}{1 + x^2}$ en un entorno de $0$?",
    options: ["$\\sum x^{2n}$", "$\\sum (-1)^n x^{n}$", "$\\sum (-1)^n x^{2n}$", "$\\sum \\frac{(-1)^n x^{2n + 1}}{2n + 1}$"],
    answer: 2,
    steps: [
      { say: "Es la geométrica con razón −x²:", tex: r`\frac{1}{1 - (-x^2)} = \sum (-x^2)^n` },
      { say: "Separamos el signo; vale si x² < 1.", tex: r`\sum (-1)^n x^{2n},\quad |x| < 1` },
    ],
  },
  {
    id: "c3-exponencial",
    lesson: "series-taylor",
    q: "¿En qué conjunto coincide la serie de Taylor de $e^x$ en $0$ con $e^x$?",
    options: ["En $(-1;\\ 1)$", "En $[-1;\\ 1]$", "En todo $\\mathbb{R}$", "En $[0;\\ +\\infty)$"],
    answer: 2,
    steps: [
      { say: "Con el cociente, el límite es 0 para cualquier x: el radio es infinito.", tex: r`\frac{|x|^{n + 1}/(n + 1)!}{|x|^n/n!} = \frac{|x|}{n + 1} \to 0` },
      { say: "Y el resto de Lagrange tiende a 0 para todo x, así que la serie coincide con la función:", tex: r`e^x = \sum_{n = 0}^{\infty} \frac{x^n}{n!}` },
    ],
  },
];
