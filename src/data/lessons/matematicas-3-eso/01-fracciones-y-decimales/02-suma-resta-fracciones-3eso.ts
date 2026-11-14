import type { InteractiveLesson } from "@/lib/lesson/types";
import { TEMA_3ESO_1_SUBTITLE } from "@/data/lessons/shared";

export const sumaRestaFracciones3esoLesson: InteractiveLesson = {
  slug: "suma-resta-fracciones-3eso",
  title: "2. Suma y resta de fracciones",
  subtitle: TEMA_3ESO_1_SUBTITLE,
  stage: { theme: "board" },
  steps: [
    {
      id: "mismo-denominador",
      type: "slide",
      help: [
        {
          label: "Trozos del mismo tamaño",
          message: "Si los trozos son iguales, sumar es contar: $2$ cuartos y $3$ cuartos son $5$ cuartos.",
        },
        {
          label: "El denominador no se suma",
          message: "El denominador solo dice cómo de grande es cada trozo; al sumar no cambia.",
        },
      ],
      title: "Con el mismo denominador",
      blocks: [
        {
          kind: "rule",
          text: "Se suman o restan los **numeradores** y se mantiene el **denominador**.",
          formula: "\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}",
        },
        {
          kind: "example",
          lines: [
            { math: "\\dfrac{2}{4} + \\dfrac{3}{4} = \\dfrac{5}{4}" },
            { math: "\\dfrac{7}{9} - \\dfrac{10}{9} = -\\dfrac{3}{9} = -\\dfrac{1}{3}", note: "el resultado puede ser negativo" },
          ],
        },
      ],
      visual: { kind: "anim", scene: "fraccion-barras-suma", params: { a: 2, b: 4, c: 3, d: 4, op: "+" } },
    },
    {
      id: "colorea-resta",
      type: "fraction_pick",
      help: [
        {
          label: "¿Qué coloreo?",
          message: "Lo que queda: parte de $7$ décimos y quita $3$. Cuenta los que sobreviven.",
        },
        {
          label: "¿Cambia el denominador?",
          message: "No: los trozos siguen siendo décimos. Restar solo cambia cuántos hay.",
        },
      ],
      title: "Resta coloreando",
      question: "Colorea en la barra el resultado de $\\dfrac{7}{10} - \\dfrac{3}{10}$.",
      shape: "bar",
      numerator: 4,
      denominator: 10,
      hint: "Quedan $7 - 3$ trozos, todos décimos.",
      explanation:
        "$\\dfrac{7}{10} - \\dfrac{3}{10} = \\dfrac{4}{10}$: se restan los trozos y el denominador no cambia. Después se simplifica: $\\dfrac{4}{10} = \\dfrac{2}{5}$.",
    },
    {
      id: "distinto-denominador",
      type: "slide",
      help: [
        {
          label: "Por qué el m.c.m.",
          message: "Necesitas trozos del mismo tamaño para las dos fracciones. El denominador común más pequeño es el m.c.m.",
        },
        {
          label: "Cuánto amplificar",
          message: "Divide el m.c.m. entre el denominador de cada fracción: ese es el factor por el que multiplicas arriba y abajo.",
        },
      ],
      title: "Con distinto denominador: el m.c.m.",
      blocks: [
        {
          kind: "steps",
          items: [
            "Halla el **m.c.m.** de los denominadores.",
            "Amplifica cada fracción hasta ese denominador.",
            "Suma o resta los numeradores.",
            "Simplifica el resultado.",
          ],
        },
        {
          kind: "example",
          title: "4/3 − 3/4",
          lines: [
            { math: "\\text{m.c.m.}(3, 4) = 12" },
            { math: "\\dfrac{4}{3} - \\dfrac{3}{4} = \\dfrac{16}{12} - \\dfrac{9}{12} = \\dfrac{7}{12}" },
          ],
        },
      ],
      visual: { kind: "anim", scene: "fraccion-barras-suma", params: { a: 4, b: 3, c: 3, d: 4, op: "-" } },
    },
    {
      id: "check-resta",
      type: "fraction_work",
      help: [
        {
          label: "¿Qué denominador común uso?",
          message: "Busca un múltiplo de $8$ y de $12$. Los múltiplos de $12$ son $12$, $24$, $36$…: ¿cuál es el primero que también es múltiplo de $8$?",
        },
        {
          label: "¿Por cuánto amplifico?",
          message: "Divide el denominador común entre cada denominador: ese es el factor por el que multiplicas arriba y abajo.",
        },
        {
          label: "Quiero saber si es razonable",
          message: "$\\frac{5}{8}$ es algo más que la mitad y $\\frac{7}{12}$ también: la suma queda un poco por encima de $1$.",
        },
      ],
      title: "Suma con distinto denominador",
      question: "Calcula $\\frac{5}{8} + \\frac{7}{12}$ línea a línea.",
      a: 5,
      b: 8,
      c: 7,
      d: 12,
      op: "+",
      hint: "Empieza por un denominador común: un múltiplo de $8$ y de $12$.",
      explanation:
        "$\\text{m.c.m.}(8, 12) = 24$, así que $\\frac{5}{8} + \\frac{7}{12} = \\frac{15}{24} + \\frac{14}{24} = \\frac{29}{24}$, que ya es irreducible.",
    },
    {
      id: "signo-del-resultado",
      type: "classify",
      help: [
        {
          label: "¿En qué me fijo?",
          message: "En qué fracción es mayor. Si empiezas con la menor y le quitas la mayor, el resultado es negativo.",
        },
        {
          label: "¿Cómo comparo fracciones?",
          message: "Pásalas a común denominador y compara numeradores, o compáralas con $\\frac{1}{2}$ si es más rápido.",
        },
      ],
      title: "¿Positivo o negativo?",
      question: "Antes de calcular: ¿qué restas darán un resultado positivo y cuáles negativo?",
      groups: [
        { id: "pos", label: "Positivo" },
        { id: "neg", label: "Negativo" },
      ],
      items: [
        { id: "i1", text: "$\\frac{1}{3} - \\frac{1}{2}$", group: "neg" },
        { id: "i2", text: "$\\frac{3}{4} - \\frac{2}{3}$", group: "pos" },
        { id: "i3", text: "$\\frac{2}{5} - \\frac{3}{4}$", group: "neg" },
        { id: "i4", text: "$\\frac{7}{8} - \\frac{5}{6}$", group: "pos" },
        { id: "i5", text: "$\\frac{1}{6} - \\frac{1}{4}$", group: "neg" },
        { id: "i6", text: "$\\frac{5}{6} - \\frac{3}{4}$", group: "pos" },
      ],
      hint: "Decide cuál de las dos fracciones es mayor.",
      explanation:
        "La resta es positiva si la primera fracción es mayor que la segunda, y negativa si es menor. Por ejemplo, $\\frac{1}{3} - \\frac{1}{2} = \\frac{2}{6} - \\frac{3}{6} = -\\frac{1}{6}$.",
    },
    {
      id: "varios-terminos",
      type: "slide",
      help: [
        {
          label: "Un solo denominador",
          message: "Con varios términos, busca el m.c.m. de todos los denominadores a la vez y pasa todo a ese denominador.",
        },
        {
          label: "Cuidado con los signos",
          message: "Un signo menos delante de una fracción afecta a todo su numerador: $-\\frac{25}{60}$ resta $25$ sesentavos.",
        },
      ],
      title: "Sumas y restas con varios términos",
      blocks: [
        {
          kind: "example",
          title: "7/10 − 5/12 + 2",
          lines: [
            { math: "\\text{m.c.m.}(10, 12, 1) = 60" },
            { math: "\\dfrac{7}{10} - \\dfrac{5}{12} + 2 = \\dfrac{42}{60} - \\dfrac{25}{60} + \\dfrac{120}{60}" },
            { math: "= \\dfrac{42 - 25 + 120}{60} = \\dfrac{137}{60}" },
          ],
        },
        {
          kind: "warning",
          text: "Un número entero también se amplifica: $2 = \\frac{2}{1} = \\frac{120}{60}$. No se queda suelto al pasar a común denominador.",
        },
      ],
      arrange: "stack",
    },
    {
      id: "check-simplificar",
      type: "fraction_work",
      help: [
        {
          label: "¿Qué denominador común uso?",
          message: "$12$ y $15$ comparten el factor $3$: el m.c.m. es menor que $12 \\cdot 15$. Descompón los dos si dudas.",
        },
        {
          label: "¿Cómo sé si se puede simplificar?",
          message: "Mira si el numerador y el denominador del resultado son divisibles entre un mismo número: aquí, fíjate en el $5$ y en el $3$.",
        },
        {
          label: "Quiero saber si es razonable",
          message: "$\\frac{11}{12}$ es casi $1$ y $\\frac{7}{15}$ es algo menos que la mitad: el resultado queda un poco por debajo de la mitad.",
        },
      ],
      title: "Resta y simplifica",
      question: "Calcula $\\frac{11}{12} - \\frac{7}{15}$ línea a línea y termina con la fracción irreducible.",
      a: 11,
      b: 12,
      c: 7,
      d: 15,
      op: "-",
      hint: "Busca el m.c.m. de $12$ y $15$.",
      explanation:
        "$\\text{m.c.m.}(12, 15) = 60$, así que $\\frac{11}{12} - \\frac{7}{15} = \\frac{55}{60} - \\frac{28}{60} = \\frac{27}{60} = \\frac{9}{20}$.",
    },
    {
      id: "check-tres",
      type: "fill_in_blank",
      answerFormat: "fraction",
      help: [
        {
          label: "m.c.m. de tres",
          message: "$\\text{m.c.m.}(3, 4, 6) = 12$. Los numeradores quedan $8$, $9$ y $10$.",
        },
        {
          label: "Quiero saber si es razonable",
          message: "Los dos primeros sumandos pasan de $1$ y luego quitas casi $1$: el resultado queda algo más de la mitad.",
        },
      ],
      title: "Tres términos, sin guía",
      question: "Calcula $\\dfrac{2}{3} + \\dfrac{3}{4} - \\dfrac{5}{6}$ (escribe la fracción irreducible).",
      correctAnswers: ["7/12"],
      hint: "Pasa las tres fracciones a $12$.",
      explanation: "$\\frac{8}{12} + \\frac{9}{12} - \\frac{10}{12} = \\frac{7}{12}$.",
    },
    {
      id: "check-error",
      type: "predict",
      help: [
        {
          label: "Prueba con números sencillos",
          message: "$\\frac{1}{2} + \\frac{1}{2}$ debe dar $1$. ¿Qué daría sumando denominadores?",
        },
      ],
      title: "Detecta el error",
      question: "Un alumno escribe $\\dfrac{1}{3} + \\dfrac{1}{4} = \\dfrac{2}{7}$. ¿Qué ha hecho mal?",
      mode: "choice",
      choices: [
        { id: "den", label: "Ha sumado también los denominadores en lugar de buscar un denominador común" },
        { id: "num", label: "Ha sumado mal los numeradores", incorrectFeedback: "Los numeradores sí suman $2$, pero eso solo vale con el mismo denominador." },
        { id: "bien", label: "Está bien hecho", incorrectFeedback: "El resultado $\\frac{2}{7}$ es menor que $\\frac{1}{3}$: una suma de positivos no puede dar menos que un sumando." },
      ],
      correctChoiceId: "den",
      shuffleChoices: true,
      explanation: "Lo correcto es $\\frac{4}{12} + \\frac{3}{12} = \\frac{7}{12}$.",
    },
  ],
};
