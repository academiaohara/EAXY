import type { InteractiveLesson } from "@/lib/lesson/types";
import { TEMA_2ESO_3_SUBTITLE } from "@/data/lessons/shared";

export const sumaRestaFracciones2esoLesson: InteractiveLesson = {
  slug: "suma-resta-fracciones-2eso",
  title: "2. Suma y resta de fracciones",
  subtitle: TEMA_2ESO_3_SUBTITLE,
  stage: { theme: "board" },
  steps: [
    {
      id: "mismo-denominador",
      type: "slide",
      help: [
        {
          label: "Se cuentan trozos",
          message: "Si los trozos son del mismo tamaño, sumar es contar cuántos hay en total: $2$ cuartos y $3$ cuartos son $5$ cuartos.",
        },
        {
          label: "El denominador no se suma",
          message: "El denominador solo dice el tamaño del trozo y no cambia: $\\frac{2}{4} + \\frac{3}{4} \\ne \\frac{5}{8}$.",
        },
      ],
      title: "Con el mismo denominador",
      blocks: [
        {
          kind: "rule",
          text: "Se suman (o restan) los **numeradores** y se deja el **mismo denominador**.",
          formula: "\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}",
        },
        {
          kind: "example",
          lines: [{ math: "\\dfrac{2}{4} + \\dfrac{3}{4} = \\dfrac{2 + 3}{4} = \\dfrac{5}{4}" }],
        },
      ],
      visual: { kind: "anim", scene: "fraccion-barras-suma", params: { a: 2, b: 4, c: 3, d: 4, op: "+" } },
    },
    {
      id: "colorea-suma",
      type: "fraction_pick",
      help: [
        {
          label: "¿Cuántos trozos coloreo?",
          message: "Primero los $3$ octavos y, a continuación, otros $2$ octavos. Cuenta cuántos llevas en total.",
        },
        {
          label: "¿Cambia el denominador?",
          message: "No: la barra sigue partida en $8$ trozos. Sumar solo cambia cuántos están coloreados.",
        },
      ],
      title: "Suma coloreando",
      question: "Colorea en la barra el resultado de $\\dfrac{3}{8} + \\dfrac{2}{8}$.",
      shape: "bar",
      numerator: 5,
      denominator: 8,
      hint: "Colorea $3$ trozos y luego $2$ más: todos son octavos.",
      explanation: "$\\dfrac{3}{8} + \\dfrac{2}{8} = \\dfrac{5}{8}$: se cuentan trozos ($3 + 2$) y el denominador no cambia.",
    },
    {
      id: "distinto-denominador",
      type: "slide",
      help: [
        {
          label: "Por qué el m.c.m.",
          message: "Buscas trozos del mismo tamaño que valgan para las dos fracciones: el denominador común más pequeño es el m.c.m. de los denominadores.",
        },
        {
          label: "Cómo amplificar",
          message: "Divide el m.c.m. entre cada denominador: ese es el número por el que multiplicas numerador y denominador.",
        },
      ],
      title: "Con distinto denominador: el m.c.m.",
      blocks: [
        {
          kind: "steps",
          items: [
            "Calcula el **m.c.m.** de los denominadores.",
            "**Amplifica** cada fracción hasta ese denominador.",
            "Suma o resta los numeradores.",
            "**Simplifica** si se puede.",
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
      id: "mayor-o-menor-que-uno",
      type: "classify",
      help: [
        {
          label: "¿Cómo lo decido sin calcular?",
          message: "Compara cada fracción con la mitad o con $1$. Dos fracciones que juntas pasan de $1$ dan un resultado mayor que $1$.",
        },
        {
          label: "En las restas",
          message: "Una resta nunca da más que la fracción de partida: si empiezas con menos de $1$, el resultado será menor que $1$.",
        },
      ],
      title: "¿Mayor o menor que 1?",
      question: "Sin calcular con exactitud: ¿qué operaciones darán un resultado mayor que $1$ y cuáles menor que $1$?",
      groups: [
        { id: "menor", label: "Menor que 1" },
        { id: "mayor", label: "Mayor que 1" },
      ],
      items: [
        { id: "i1", text: "$\\frac{1}{2} + \\frac{1}{3}$", group: "menor" },
        { id: "i2", text: "$\\frac{2}{3} + \\frac{3}{4}$", group: "mayor" },
        { id: "i3", text: "$\\frac{5}{6} - \\frac{1}{4}$", group: "menor" },
        { id: "i4", text: "$\\frac{7}{4} - \\frac{1}{2}$", group: "mayor" },
        { id: "i5", text: "$\\frac{1}{4} + \\frac{1}{6}$", group: "menor" },
        { id: "i6", text: "$\\frac{5}{6} + \\frac{1}{2}$", group: "mayor" },
      ],
      hint: "Fíjate en cuánto suman las dos fracciones: ¿pasan de la unidad?",
      explanation:
        "$\\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6}$, $\\frac{5}{6} - \\frac{1}{4} = \\frac{7}{12}$ y $\\frac{1}{4} + \\frac{1}{6} = \\frac{5}{12}$ son menores que $1$. $\\frac{2}{3} + \\frac{3}{4} = \\frac{17}{12}$, $\\frac{7}{4} - \\frac{1}{2} = \\frac{5}{4}$ y $\\frac{5}{6} + \\frac{1}{2} = \\frac{4}{3}$ son mayores.",
    },
    {
      id: "check-resta",
      type: "fill_in_blank",
      answerFormat: "fraction",
      help: [
        {
          label: "Denominador común",
          message: "$\\text{m.c.m.}(6, 4) = 12$ para $\\frac{5}{6} - \\frac{1}{4}$... prueba con ese.",
        },
        {
          label: "Simplifica al final",
          message: "Si el numerador y el denominador son pares, divide entre $2$.",
        },
        {
          label: "Quiero saber si es razonable",
          message: "$\\frac{5}{6}$ es casi $1$ y le quitas un cuarto: el resultado queda algo por encima de la mitad.",
        },
      ],
      title: "Ahora, sin guía",
      question: "Calcula $\\dfrac{5}{6} - \\dfrac{1}{4}$ (escribe la fracción, ya simplificada).",
      correctAnswers: ["7/12"],
      hint: "El denominador común más pequeño es $12$.",
      explanation: "$\\frac{10}{12} - \\frac{3}{12} = \\frac{7}{12}$.",
      solution: { scene: "fraccion-suma-pasos", params: { a: 5, b: 6, c: 1, d: 4, op: "-" } },
    },
    {
      id: "check-problema",
      type: "predict",
      help: [
        {
          label: "Qué se pide",
          message: "Lo que queda es el total menos lo que se ha consumido: $1 - (\\frac{1}{3} + \\frac{1}{4})$.",
        },
        {
          label: "La unidad como fracción",
          message: "$1 = \\frac{12}{12}$ cuando el denominador común es $12$.",
        },
      ],
      title: "Una tarta",
      question: "Se come $\\dfrac{1}{3}$ de una tarta por la mañana y $\\dfrac{1}{4}$ por la tarde. ¿Qué fracción queda?",
      mode: "choice",
      choices: [
        { id: "5-12", label: "$\\dfrac{5}{12}$" },
        { id: "7-12", label: "$\\dfrac{7}{12}$", incorrectFeedback: "Es lo que se ha comido ($\\frac{4}{12} + \\frac{3}{12}$); lo que queda es el resto hasta la unidad." },
        { id: "2-7", label: "$\\dfrac{2}{7}$", incorrectFeedback: "No se suman denominadores: $3 + 4$ no es el tamaño del trozo." },
        { id: "1-12", label: "$\\dfrac{1}{12}$", incorrectFeedback: "Has restado $\\frac{1}{3} - \\frac{1}{4}$ en vez de calcular lo que queda de la unidad." },
      ],
      correctChoiceId: "5-12",
      shuffleChoices: true,
      explanation: "Se ha comido $\\frac{4}{12} + \\frac{3}{12} = \\frac{7}{12}$. Queda $\\frac{12}{12} - \\frac{7}{12} = \\frac{5}{12}$.",
    },
  ],
};
