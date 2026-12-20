import type { TestQuestion } from "../types";

const r = String.raw;

/** Tema 4. Funciones de varias variables: preguntas propias del tipo de las de los exámenes. */
export const TEMA_4: TestQuestion[] = [
  {
    id: "c4-dominio",
    lesson: "funciones-dos-variables",
    q: "¿Cuál es el dominio de $f(x, y) = \\sqrt{9 - x^2 - y^2}$?",
    options: ["$x^2 + y^2 \\le 9$", "$x^2 + y^2 < 9$", "$x^2 + y^2 \\ge 9$", "$x^2 + y^2 \\le 3$"],
    answer: 0,
    steps: [
      { say: "La raíz cuadrada pide un radicando mayor o igual que 0:", tex: r`9 - x^2 - y^2 \ge 0` },
      { say: "Pasamos los cuadrados al otro lado: es el disco cerrado de radio 3.", tex: r`x^2 + y^2 \le 9` },
    ],
  },
  {
    id: "c4-nivel",
    lesson: "funciones-dos-variables",
    q: "¿Cómo son las curvas de nivel de $f(x, y) = x - y^2$?",
    options: ["Circunferencias de centro el origen", "Rectas paralelas entre sí", "Parábolas de eje horizontal", "Hipérbolas equiláteras"],
    answer: 2,
    steps: [
      { say: "Igualamos f a una constante c:", tex: r`x - y^2 = c` },
      { say: "Despejamos x: para cada c sale una parábola que se abre hacia la derecha.", tex: r`x = y^2 + c` },
    ],
  },
  {
    id: "c4-rectas",
    lesson: "limites-dobles",
    q: "Para $f(x, y) = \\frac{x^2 - y^2}{x^2 + 2y^2}$, ¿cuánto vale el límite en el origen siguiendo la recta $y = x$?",
    options: ["$1$", "$\\frac{1}{3}$", "$-\\frac{1}{2}$", "$0$"],
    answer: 3,
    steps: [
      { say: "Sustituimos y = x:", tex: r`\frac{x^2 - x^2}{x^2 + 2x^2} = \frac{0}{3x^2}` },
      { say: "El numerador es 0 para todo x distinto de 0, así que el límite por esa recta es 0.", tex: r`\lim_{x \to 0} 0 = 0` },
    ],
  },
  {
    id: "c4-no-existe",
    lesson: "limites-dobles",
    q: "Por las rectas $y = mx$, un límite doble en el origen da $\\frac{1 + m^2}{2 + m^2}$. ¿Qué se concluye?",
    options: ["Existe y vale $\\frac{1}{2}$", "Existe y vale $1$", "No existe", "Hay que probar con polares"],
    answer: 2,
    steps: [
      { say: "Damos dos valores a m:", tex: r`m = 0 \to \frac{1}{2};\quad m = 1 \to \frac{2}{3}` },
      { say: "Dos caminos que dan límites distintos bastan para que el límite no exista.", tex: r`\frac{1}{2} \ne \frac{2}{3}` },
    ],
  },
  {
    id: "c4-polares",
    lesson: "limites-dobles",
    q: "¿Cuánto vale $\\lim\\limits_{(x, y) \\to (0, 0)} \\frac{x^3}{x^2 + y^2}$?",
    options: ["$1$", "$0$", "No existe", "$\\frac{1}{2}$"],
    answer: 1,
    steps: [
      { say: "Pasamos a polares: el denominador es r².", tex: r`\frac{r^3\cos^3\theta}{r^2} = r\cos^3\theta` },
      { say: "El coseno está acotado y r tiende a 0, sin depender del ángulo.", tex: r`|r\cos^3\theta| \le r \to 0` },
    ],
  },
  {
    id: "c4-parcial",
    lesson: "derivadas-parciales",
    q: "Si $f(x, y) = x^2 e^{y}$, ¿cuánto vale $f_y(2, 0)$?",
    options: ["$4$", "$0$", "$2$", "$1$"],
    answer: 0,
    steps: [
      { say: "Derivamos respecto de y con x fija: x² es una constante.", tex: r`f_y = x^2 e^{y}` },
      { say: "Sustituimos x = 2 e y = 0:", tex: r`4 \cdot e^0 = 4` },
    ],
  },
  {
    id: "c4-plano",
    lesson: "plano-tangente",
    q: "¿Cuál es el plano tangente a $z = x^2 + y^2$ en el punto $(1, 1, 2)$?",
    options: ["$z = 2x + 2y$", "$z = 2x + 2y - 2$", "$z = x + y$", "$z = 2x + 2y + 2$"],
    answer: 1,
    steps: [
      { say: "Las parciales en (1, 1) valen 2 y 2:", tex: r`f_x = 2x = 2;\quad f_y = 2y = 2` },
      { say: "Sustituimos en la ecuación del plano tangente:", tex: r`z = 2 + 2(x - 1) + 2(y - 1) = 2x + 2y - 2` },
    ],
  },
  {
    id: "c4-diferenciable",
    lesson: "plano-tangente",
    q: "Si $f$ tiene derivadas parciales en $(0, 0)$ pero no es continua allí, ¿qué se puede asegurar?",
    options: ["Es diferenciable en $(0, 0)$", "Tiene plano tangente en $(0, 0)$", "No es diferenciable en $(0, 0)$", "Sus parciales son continuas en $(0, 0)$"],
    answer: 2,
    steps: [
      { say: "Una función diferenciable en un punto es continua en él:", tex: r`\text{diferenciable} \Rightarrow \text{continua}` },
      { say: "Como no es continua, no puede ser diferenciable, aunque tenga parciales.", tex: r`\text{no continua} \Rightarrow \text{no diferenciable}` },
    ],
  },
  {
    id: "c4-gradiente",
    lesson: "gradiente",
    q: "¿Cuánto vale el gradiente de $f(x, y) = x^2 y + y^3$ en $(1, 2)$?",
    options: ["$(4,\\ 13)$", "$(2,\\ 12)$", "$(4,\\ 12)$", "$(1,\\ 13)$"],
    answer: 0,
    steps: [
      { say: "Calculamos las dos parciales:", tex: r`f_x = 2xy;\quad f_y = x^2 + 3y^2` },
      { say: "Sustituimos x = 1 e y = 2:", tex: r`(2 \cdot 2,\ 1 + 12) = (4,\ 13)` },
    ],
  },
  {
    id: "c4-direccional",
    lesson: "gradiente",
    q: "Si el gradiente de $f$ en $P$ es $(3, 4)$, ¿cuánto vale la derivada direccional de $f$ en $P$ según el vector $(1, 0)$?",
    options: ["$4$", "$5$", "$7$", "$3$"],
    answer: 3,
    steps: [
      { say: "El vector (1, 0) ya es unitario:", tex: r`|(1, 0)| = 1` },
      { say: "Hacemos el producto escalar con el gradiente:", tex: r`(3, 4) \cdot (1, 0) = 3` },
    ],
  },
  {
    id: "c4-maxima",
    lesson: "gradiente",
    q: "Si el gradiente de $f$ en $P$ es $(3, 4)$, ¿cuál es el mayor valor de la derivada direccional en $P$?",
    options: ["$7$", "$12$", "$5$", "$25$"],
    answer: 2,
    steps: [
      { say: "La derivada direccional es el módulo del gradiente por el coseno del ángulo:", tex: r`D_u f = |\nabla f| \cos\alpha` },
      { say: "Es máxima con el coseno igual a 1, en la dirección del gradiente:", tex: r`|\nabla f| = \sqrt{9 + 16} = 5` },
    ],
  },
  {
    id: "c4-ortogonal",
    lesson: "gradiente",
    q: "En un punto donde el gradiente no se anula, ¿cómo es el gradiente respecto de la curva de nivel que pasa por él?",
    options: ["Tangente a la curva", "Perpendicular a la curva", "Paralelo al eje x", "Paralelo al eje y"],
    answer: 1,
    steps: [
      { say: "A lo largo de la curva de nivel f no cambia: su derivada direccional en la dirección tangente es 0.", tex: r`\nabla f \cdot t = 0` },
      { say: "Producto escalar nulo quiere decir vectores perpendiculares.", tex: r`\nabla f \perp t` },
    ],
  },
  {
    id: "c4-schwarz",
    lesson: "derivadas-segundas",
    q: "Para $f(x, y) = x^3 y^2$, ¿cuánto vale $f_{xy}$?",
    options: ["$3x^2y^2$", "$6xy^2$", "$2x^3$", "$6x^2y$"],
    answer: 3,
    steps: [
      { say: "Derivamos primero respecto de x:", tex: r`f_x = 3x^2 y^2` },
      { say: "Derivamos el resultado respecto de y:", tex: r`f_{xy} = 6x^2 y` },
    ],
  },
  {
    id: "c4-cadena",
    lesson: "regla-cadena",
    q: "Si $z = x^2 + y^2$ con $x = t$, $y = t^2$, ¿cuánto vale $\\frac{dz}{dt}$ en $t = 1$?",
    options: ["$6$", "$4$", "$2$", "$3$"],
    answer: 0,
    steps: [
      { say: "Escribimos la regla de la cadena:", tex: r`\frac{dz}{dt} = f_x\,x' + f_y\,y' = 2x \cdot 1 + 2y \cdot 2t` },
      { say: "En t = 1, x = 1 e y = 1:", tex: r`2 + 4 = 6` },
    ],
  },
  {
    id: "c4-implicita",
    lesson: "regla-cadena",
    q: "La ecuación $x^2 + y^2 = 25$ define $y(x)$ cerca de $(3, 4)$. ¿Cuánto vale $y'(3)$?",
    options: ["$\\frac{4}{3}$", "$-\\frac{3}{4}$", "$\\frac{3}{4}$", "$-\\frac{4}{3}$"],
    answer: 1,
    steps: [
      { say: "Usamos la derivada implícita con F = x² + y² − 25:", tex: r`y' = -\frac{F_x}{F_y} = -\frac{2x}{2y}` },
      { say: "Sustituimos el punto:", tex: r`-\frac{3}{4}` },
    ],
  },
  {
    id: "c4-hessiano",
    lesson: "extremos-relativos",
    q: "En un punto crítico, $f_{xx} = 2$, $f_{yy} = 3$ y $f_{xy} = 3$. ¿Qué es el punto?",
    options: ["Un mínimo relativo", "Un máximo relativo", "Un punto de silla", "No se puede saber"],
    answer: 2,
    steps: [
      { say: "Calculamos el hessiano:", tex: r`f_{xx}f_{yy} - f_{xy}^2 = 6 - 9 = -3` },
      { say: "Si el hessiano es negativo, el punto es de silla, sea cual sea el signo de fxx.", tex: r`-3 < 0` },
    ],
  },
  {
    id: "c4-criticos",
    lesson: "extremos-relativos",
    q: "¿Dónde tiene $f(x, y) = x^2 - 2x + y^2 + 4y$ su punto crítico?",
    options: ["$(-1,\\ 2)$", "$(2,\\ -4)$", "$(1,\\ 2)$", "$(1,\\ -2)$"],
    answer: 3,
    steps: [
      { say: "Igualamos las parciales a 0:", tex: r`f_x = 2x - 2 = 0;\quad f_y = 2y + 4 = 0` },
      { say: "Despejamos cada variable:", tex: r`x = 1;\quad y = -2` },
    ],
  },
  {
    id: "c4-absolutos",
    lesson: "extremos-absolutos",
    q: "¿Cuál es el máximo absoluto de $f(x, y) = x + y$ en el cuadrado $[0, 1] \\times [0, 1]$?",
    options: ["$1$", "$2$", "$0$", "$\\frac{1}{2}$"],
    answer: 1,
    steps: [
      { say: "El gradiente (1, 1) no se anula: no hay críticos dentro y el máximo está en el borde.", tex: r`\nabla f = (1, 1)` },
      { say: "f crece al aumentar x y al aumentar y: el máximo está en la esquina (1, 1).", tex: r`f(1, 1) = 2` },
    ],
  },
  {
    id: "c4-lagrange",
    lesson: "lagrange",
    q: "¿Cuál es el mínimo de $f(x, y) = x^2 + y^2$ sobre la recta $x + y = 4$?",
    options: ["$4$", "$16$", "$2$", "$8$"],
    answer: 3,
    steps: [
      { say: "Planteamos Lagrange con g = x + y − 4:", tex: r`2x = \lambda;\quad 2y = \lambda \Rightarrow x = y` },
      { say: "Sustituimos en la recta: x = y = 2.", tex: r`f(2, 2) = 4 + 4 = 8` },
    ],
  },
  {
    id: "c4-multiplicador",
    lesson: "lagrange",
    q: "En un extremo condicionado con una sola condición $g = 0$, ¿qué cumplen los gradientes?",
    options: ["Son paralelos", "Son perpendiculares", "Tienen el mismo módulo", "Los dos se anulan"],
    answer: 0,
    steps: [
      { say: "En el extremo, la curva de nivel de f toca la condición sin cruzarla:", tex: r`\nabla f = \lambda \nabla g` },
      { say: "Un vector múltiplo de otro es paralelo a él.", tex: r`\nabla f = \lambda \nabla g \Rightarrow \text{paralelos}` },
    ],
  },
];
