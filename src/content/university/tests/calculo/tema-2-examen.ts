import type { TestQuestion } from "../types";

const r = String.raw;

/** Tema 2. La integral: preguntas de test de exámenes parciales de la asignatura. */
export const TEMA_2_EXAMEN: TestQuestion[] = [
  {
    id: "c2x-sumas",
    lesson: "riemann",
    q: "Se considera una función $f$ tal que $\\int_0^1 f(x)\\,dx = 10$. ¿Qué afirmación es cierta?",
    options: [
      "$S(f, P) \\ge 10$ para cualquier partición $P$ del intervalo $[0;\\ 1]$",
      "$S(f, P) \\le 0$ para cualquier partición $P$ del intervalo $[0;\\ 1]$",
      "$s(f, P) \\ge 10$ para cualquier partición $P$ del intervalo $[0;\\ 1]$",
      "$s(f, P) \\le 1$ para cualquier partición $P$ del intervalo $[0;\\ 1]$",
    ],
    answer: 0,
    steps: [
      {
        say: "Toda suma inferior queda por debajo de la integral y toda suma superior, por encima:",
        tex: r`s(f, P) \le \int_0^1 f(x)\,dx \le S(f, P)`,
      },
      {
        say: "Como la integral vale 10, ninguna suma superior baja de 10:",
        tex: r`S(f, P) \ge 10`,
      },
    ],
  },
  {
    id: "c2x-primitiva-cuadrado",
    lesson: "primitivas",
    q: "Si $I = \\int \\frac{dx}{(x - 3)^2}$, ¿cuánto vale $I$?",
    options: [
      "$I = \\ln|x - 3| + c,\\ c \\in \\mathbb{R}$",
      "$I = \\ln(x - 3)^2 + c,\\ c \\in \\mathbb{R}$",
      "$I = -\\frac{1}{x - 3} + c,\\ c \\in \\mathbb{R}$",
      "$I = -\\frac{3}{(x - 3)^3} + c,\\ c \\in \\mathbb{R}$",
    ],
    answer: 2,
    steps: [
      {
        say: "Es una potencia de x − 3 con exponente −2: subimos el exponente y dividimos entre él.",
        tex: r`\int (x - 3)^{-2}\,dx = \frac{(x - 3)^{-1}}{-1} + c`,
      },
      {
        say: "Lo comprobamos derivando:",
        tex: r`\left(-\frac{1}{x - 3}\right)' = \frac{1}{(x - 3)^2}`,
      },
    ],
  },
];
