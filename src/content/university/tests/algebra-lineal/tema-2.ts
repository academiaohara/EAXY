import type { TestQuestion } from "../types";

const r = String.raw;

/**
 * Tema 2. Sistemas de ecuaciones lineales y matrices: preguntas del tipo de las de los parciales. Las de verdadero o
 * falso de examen se plantean como «¿Cuál de estas afirmaciones es cierta?», con la justificación en los pasos.
 */
export const TEMA_2: TestQuestion[] = [
  {
    id: "a2-tamano",
    lesson: "matrices-operaciones",
    q: "Si $A$ es $2 \\times 3$ y $B$ es $3 \\times 2$, ¿de qué tamaño es $AB$?",
    options: ["$2 \\times 2$", "$3 \\times 3$", "$2 \\times 3$", "No se puede multiplicar"],
    answer: 0,
    steps: [
      { say: "Para multiplicar, las columnas de A tienen que coincidir con las filas de B:", tex: r`(2 \times \underline{3})(\underline{3} \times 2)` },
      { say: "El resultado tiene las filas de A y las columnas de B:", tex: r`AB:\ 2 \times 2` },
    ],
  },
  {
    id: "a2-traspuesta",
    lesson: "matrices-operaciones",
    q: "¿Cuál de estas afirmaciones es cierta para matrices cuadradas $A$ y $B$ del mismo orden?",
    options: ["$AB = BA$", "$(A + B)^2 = A^2 + 2AB + B^2$", "$(AB)^t = A^t B^t$", "$(AB)^t = B^t A^t$"],
    answer: 3,
    steps: [
      { say: "Al trasponer, la casilla (i; j) de AB pasa a la (j; i): es la fila j de A por la columna i de B.", tex: r`\bigl((AB)^t\bigr)_{ij} = (AB)_{ji}` },
      { say: "Eso mismo es la fila i de la traspuesta de B por la columna j de la traspuesta de A: el orden se invierte.", tex: r`(AB)^t = B^t A^t` },
    ],
  },
  {
    id: "a2-det2",
    lesson: "determinante",
    q: "¿Cuánto vale $\\begin{vmatrix} 3 & -1 \\\\ 2 & 4 \\end{vmatrix}$?",
    options: ["$10$", "$14$", "$-14$", "$12$"],
    answer: 1,
    steps: [
      { say: "En orden 2, el producto de la diagonal principal menos el de la otra:", tex: r`3 \cdot 4 - (-1) \cdot 2` },
      { say: "Restar un número negativo es sumar:", tex: r`12 + 2 = 14` },
    ],
  },
  {
    id: "a2-sarrus",
    lesson: "determinante",
    q: "¿Cuánto vale $\\begin{vmatrix} 1 & 2 & 0 \\\\ 0 & 1 & 3 \\\\ 2 & 0 & 1 \\end{vmatrix}$?",
    options: ["$-11$", "$1$", "$13$", "$7$"],
    answer: 2,
    steps: [
      { say: "Los tres productos de la diagonal principal y sus triángulos:", tex: r`1 \cdot 1 \cdot 1 + 2 \cdot 3 \cdot 2 + 0 = 13` },
      { say: "Los de la otra diagonal, que se restan, dan 0:", tex: r`0 \cdot 1 \cdot 2 + 1 \cdot 3 \cdot 0 + 2 \cdot 0 \cdot 1 = 0` },
    ],
  },
  {
    id: "a2-det-ka",
    lesson: "propiedades-adjuntos",
    q: "Si $A$ es $3 \\times 3$ y $\\det A = 2$, ¿cuánto vale $\\det(3A)$?",
    options: ["$6$", "$18$", "$8$", "$54$"],
    answer: 3,
    steps: [
      { say: "Multiplicar la matriz por 3 multiplica por 3 cada una de sus tres filas:", tex: r`\det(3A) = 3 \cdot 3 \cdot 3 \cdot \det A` },
      { say: "Cada fila saca un factor 3 fuera del determinante:", tex: r`3^3 \cdot 2 = 54` },
    ],
  },
  {
    id: "a2-det-inversa",
    lesson: "propiedades-adjuntos",
    q: "Si $\\det A = 4$, ¿cuánto vale $\\det(A^{-1})$?",
    options: ["$\\dfrac{1}{4}$", "$-4$", "$4$", "$\\dfrac{1}{16}$"],
    answer: 0,
    steps: [
      { say: "La matriz por su inversa da la identidad, y el determinante del producto es el producto de determinantes:", tex: r`\det A \cdot \det(A^{-1}) = \det I = 1` },
      { say: "Despejamos:", tex: r`\det(A^{-1}) = \frac{1}{4}` },
    ],
  },
  {
    id: "a2-adjunto",
    lesson: "propiedades-adjuntos",
    q: "En $A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\\\ 7 & 8 & 10 \\end{pmatrix}$, ¿cuánto vale el adjunto $A_{12}$?",
    options: ["$-2$", "$2$", "$-4$", "$82$"],
    answer: 1,
    steps: [
      { say: "Tachamos la fila 1 y la columna 2 y calculamos el menor:", tex: r`M_{12} = \begin{vmatrix} 4 & 6 \\ 7 & 10 \end{vmatrix} = 40 - 42 = -2` },
      { say: "Como 1 + 2 es impar, el adjunto lleva signo menos:", tex: r`A_{12} = (-1)^{1+2} M_{12} = 2` },
    ],
  },
  {
    id: "a2-rango",
    lesson: "escalonada-rango",
    q: "¿Cuál es el rango de $\\begin{pmatrix} 1 & 2 & 3 \\\\ 2 & 4 & 6 \\\\ 1 & 0 & 1 \\end{pmatrix}$?",
    options: ["$1$", "$3$", "$2$", "$0$"],
    answer: 2,
    steps: [
      { say: "La segunda fila es el doble de la primera; al restarla, se anula:", tex: r`F_2 - 2F_1 = (0\ \ 0\ \ 0)` },
      { say: "La tercera no es proporcional a la primera, así que quedan dos pivotes:", tex: r`F_3 - F_1 = (0\ \ {-2}\ \ {-2})` },
    ],
  },
  {
    id: "a2-operacion",
    lesson: "escalonada-rango",
    q: "¿Cuál de estas operaciones de fila puede cambiar el rango de una matriz?",
    options: ["Intercambiar dos filas", "Sumar a una fila otra multiplicada por 5", "Multiplicar una fila por $-3$", "Multiplicar una fila por $0$"],
    answer: 3,
    steps: [
      { say: "Las otras tres se pueden deshacer: el rango no cambia.", tex: r`F_2 + 5F_1 \to F_2 - 5F_1` },
      { say: "Multiplicar por 0 borra la fila y no se puede deshacer:", tex: r`(1\ \ 2\ \ 0) \to (0\ \ 0\ \ 0)` },
    ],
  },
  {
    id: "a2-rouche",
    lesson: "sistemas-rouche",
    q: "Un sistema de 3 ecuaciones con 3 incógnitas tiene $\\operatorname{rg} A = 2$ y $\\operatorname{rg} A^* = 3$. ¿De qué tipo es?",
    options: ["Compatible determinado", "Compatible indeterminado con un parámetro", "Incompatible", "Compatible indeterminado con dos parámetros"],
    answer: 2,
    steps: [
      { say: "Por Rouché-Frobenius, es compatible solo si los dos rangos coinciden:", tex: r`\operatorname{rg} A = \operatorname{rg} A^*` },
      { say: "Aquí el de la ampliada es mayor: la columna de términos independientes añade rango.", tex: r`2 < 3:\ \text{SI}` },
    ],
  },
  {
    id: "a2-parametros",
    lesson: "sistemas-rouche",
    q: "Un sistema con 4 incógnitas tiene $\\operatorname{rg} A = \\operatorname{rg} A^* = 2$. ¿Qué se puede decir?",
    options: ["Tiene solución única", "Tiene infinitas soluciones con dos parámetros", "No tiene solución", "Tiene infinitas soluciones con un parámetro"],
    answer: 1,
    steps: [
      { say: "Los rangos coinciden, así que es compatible:", tex: r`\operatorname{rg} A = \operatorname{rg} A^* = 2` },
      { say: "El rango es menor que el número de incógnitas; la diferencia es el número de parámetros:", tex: r`n - \operatorname{rg} A = 4 - 2 = 2` },
    ],
  },
  {
    id: "a2-vf-cuadrado",
    lesson: "discusion-parametros",
    q: "Para un sistema de $n$ ecuaciones con $n$ incógnitas y matriz de coeficientes $A$, ¿cuál de estas afirmaciones es cierta?",
    options: ["Si es incompatible, $\\det A = 0$", "Si es compatible determinado, $\\det A = 0$", "Si es homogéneo y compatible determinado, $\\det A = 0$", "Si $\\det A = 0$, es incompatible"],
    answer: 0,
    steps: [
      { say: "Si el determinante no fuera 0, el rango de A sería n, y el de la ampliada no puede pasar de n:", tex: r`\operatorname{rg} A = \operatorname{rg} A^* = n` },
      { say: "Sería compatible determinado. Por tanto, si es incompatible, el determinante es 0:", tex: r`\text{SI} \Rightarrow \det A = 0` },
    ],
  },
  {
    id: "a2-incompatible",
    lesson: "discusion-parametros",
    q: "¿Cuándo es incompatible el sistema $x + 2y = 3,\\ 2x + ay = b$?",
    options: ["$a \\ne 4$", "$a = 4$ y $b = 6$", "$a = 4$ y $b \\ne 6$", "Nunca"],
    answer: 2,
    steps: [
      { say: "El determinante de los coeficientes se anula solo en a = 4; para el resto es compatible determinado:", tex: r`\begin{vmatrix} 1 & 2 \\ 2 & a \end{vmatrix} = a - 4` },
      { say: "Con a = 4 la segunda ecuación tiene la parte izquierda doble de la primera; falla si b no es el doble de 3:", tex: r`2x + 4y = b,\quad 2(x + 2y) = 6` },
    ],
  },
  {
    id: "a2-homogeneo",
    lesson: "discusion-parametros",
    q: "Un sistema homogéneo de 3 ecuaciones con 3 incógnitas tiene $\\det A = (a - 1)(a + 2)$. ¿Cuándo tiene soluciones distintas de la nula?",
    options: ["Nunca: un homogéneo solo tiene la nula", "Para todo $a$", "Solo si $a = 1$ o $a = -2$", "Solo si $a \\ne 1$ y $a \\ne -2$"],
    answer: 2,
    steps: [
      { say: "Un homogéneo siempre tiene la solución nula; tiene más si el rango es menor que el número de incógnitas:", tex: r`\operatorname{rg} A < 3` },
      { say: "Con A cuadrada, eso pasa justo cuando el determinante es 0:", tex: r`(a - 1)(a + 2) = 0 \iff a = 1,\ a = -2` },
    ],
  },
  {
    id: "a2-inversa",
    lesson: "matriz-inversa",
    q: "¿Cuál es la inversa de $\\begin{pmatrix} 2 & 1 \\\\ 3 & 2 \\end{pmatrix}$?",
    options: ["$\\begin{pmatrix} 2 & 3 \\\\ 1 & 2 \\end{pmatrix}$", "$\\begin{pmatrix} 2 & 1 \\\\ 3 & 2 \\end{pmatrix}$", "$\\begin{pmatrix} -2 & 1 \\\\ 3 & -2 \\end{pmatrix}$", "$\\begin{pmatrix} 2 & -1 \\\\ -3 & 2 \\end{pmatrix}$"],
    answer: 3,
    steps: [
      { say: "El determinante es 4 − 3 = 1, así que existe la inversa:", tex: r`\det A = 1` },
      { say: "Intercambiamos los de la diagonal, cambiamos el signo de los otros dos y dividimos entre 1:", tex: r`A^{-1} = \begin{pmatrix} 2 & -1 \\ -3 & 2 \end{pmatrix}` },
    ],
  },
  {
    id: "a2-sin-inversa",
    lesson: "matriz-inversa",
    q: "¿Cuál de estas matrices no tiene inversa?",
    options: ["$\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$", "$\\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$", "$\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$", "$\\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}$"],
    answer: 1,
    steps: [
      { say: "Una matriz cuadrada tiene inversa si y solo si su determinante no es 0:", tex: r`\exists A^{-1} \iff \det A \ne 0` },
      { say: "En la segunda, la segunda fila es el doble de la primera:", tex: r`1 \cdot 4 - 2 \cdot 2 = 0` },
    ],
  },
];
