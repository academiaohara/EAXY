import type { InteractiveLesson } from "@/lib/lesson/types";
import { TEMA_1ESO_8_SUBTITLE } from "@/data/lessons/shared";

export const operacionesFraccionesSumaRestaLesson: InteractiveLesson = {
  slug: "operaciones-fracciones-suma-resta",
  title: "2. Suma y resta de fracciones",
  subtitle: TEMA_1ESO_8_SUBTITLE,
  stage: { theme: "board" },
  steps: [
    {
      id: "igual-denominador",
      type: "slide",
      help: [
        {
          label: "¿Por qué solo sumo arriba?",
          message: "Porque los trozos son del mismo tamaño: sumas cuántos hay, no cambias su tamaño.",
        },
        {
          label: "Con otro ejemplo",
          message: "$3$ novenos más $4$ novenos son $7$ novenos, igual que $3$ manzanas más $4$ manzanas son $7$ manzanas.",
        },
        {
          label: "No olvides simplificar",
          message: "Si el resultado se puede simplificar, hazlo para dar la fracción irreducible.",
        },
      ],
      title: "Mismo denominador: se cuentan trozos",
      blocks: [
        {
          kind: "rule",
          title: "Regla",
          text: "Se suman o restan los **numeradores**; el denominador se queda igual.",
          formula: "\\frac{a}{c} \\pm \\frac{b}{c} = \\frac{a \\pm b}{c}",
        },
        {
          kind: "example",
          lines: [
            {
              math: "\\frac{5}{9} + \\frac{8}{9} - \\frac{7}{9} = \\frac{5 + 8 - 7}{9} = \\frac{6}{9} = \\frac{2}{3}",
              note: "al final, se simplifica",
            },
          ],
        },
        {
          kind: "warning",
          text: "No se suman los denominadores: $\\frac{2}{4} + \\frac{3}{4}$ es $\\frac{5}{4}$, **no** $\\frac{5}{8}$. El tamaño del trozo no cambia.",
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
          message: "Primero los $2$ séptimos y, a continuación, otros $3$ séptimos. Cuenta cuántos llevas en total.",
        },
        {
          label: "¿Y el denominador?",
          message: "La barra sigue partida en $7$ trozos: sumar no cambia el tamaño de cada trozo, solo cuántos hay coloreados.",
        },
      ],
      title: "Suma coloreando",
      question: "Colorea en la barra el resultado de $\\frac{2}{7} + \\frac{3}{7}$.",
      shape: "bar",
      numerator: 5,
      denominator: 7,
      hint: "Colorea $2$ trozos y luego $3$ más: todos son séptimos.",
      explanation: "$\\dfrac{2}{7} + \\dfrac{3}{7} = \\dfrac{5}{7}$: se cuentan trozos ($2 + 3$) y el denominador no cambia.",
    },
    {
      id: "distinto-denominador",
      type: "slide",
      help: [
        {
          label: "¿Por qué hace falta igualar?",
          message: "No puedes sumar medios con quintos, igual que no sumas metros con kilos: primero hay que expresarlos con el mismo tipo de trozo.",
        },
        {
          label: "¿Qué denominador elijo?",
          message: "El m.c.m. de los denominadores. Con otro múltiplo común también funciona, pero salen cifras mayores.",
        },
        {
          label: "Orden de los pasos",
          message: "Primero el m.c.m., luego las fracciones equivalentes, después operas los numeradores y por último simplificas.",
        },
      ],
      title: "Distinto denominador: primero se igualan los trozos",
      blocks: [
        {
          kind: "steps",
          items: [
            "Calcula el **m.c.m.** de los denominadores.",
            "Escribe cada fracción como equivalente con ese denominador.",
            "Opera los numeradores como en el caso anterior y **simplifica**.",
          ],
        },
        {
          kind: "example",
          title: "$\\frac{4}{3} - \\frac{3}{4}$",
          lines: [
            { math: "\\text{m.c.m.}(3, 4) = 12" },
            { math: "\\frac{4}{3} - \\frac{3}{4} = \\frac{16}{12} - \\frac{9}{12}", note: "$12 : 3 = 4$ y $12 : 4 = 3$" },
            { math: "= \\frac{16 - 9}{12} = \\frac{7}{12}" },
          ],
        },
      ],
      visual: { kind: "anim", scene: "fraccion-barras-suma", params: { a: 4, b: 3, c: 3, d: 4, op: "-" } },
    },
    {
      id: "gasto-manuel",
      type: "fraction_work",
      help: [
        {
          label: "¿Qué operación hago?",
          message: "Las dos fracciones son partes del mismo dinero, y te piden lo que se ha gastado en total: se juntan, es decir, se suma.",
        },
        {
          label: "¿Puedo sumar medios y tercios tal cual?",
          message: "No: son trozos de distinto tamaño. Escríbelos con un denominador que sea múltiplo de $2$ y de $3$.",
        },
        {
          label: "Quiero saber si es razonable",
          message: "Un medio y un tercio es más que la mitad pero menos que $1$: el resultado tiene que quedar entre esos dos valores.",
        },
      ],
      title: "Cine y hamburguesa",
      question:
        "Manuel gasta la mitad de su dinero en el cine y la tercera parte en una hamburguesa. ¿Qué fracción ha gastado? Calcula $\\frac{1}{2} + \\frac{1}{3}$ línea a línea.",
      a: 1,
      b: 2,
      c: 1,
      d: 3,
      op: "+",
      hint: "Empieza por un denominador común: un múltiplo de $2$ y de $3$.",
      explanation:
        "$\\frac{1}{2} + \\frac{1}{3} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$ de su dinero. Le queda $1 - \\frac{5}{6} = \\frac{1}{6}$.",
    },
    {
      id: "directa-o-igualar",
      type: "classify",
      help: [
        {
          label: "¿En qué me fijo?",
          message: "Solo en los denominadores. Si son iguales, los trozos ya son del mismo tamaño y se opera directamente.",
        },
        {
          label: "¿Y si uno es múltiplo del otro?",
          message: "Siguen siendo trozos distintos: tercios y sextos no son lo mismo. Hay que igualar, aunque solo cambie una de las dos fracciones.",
        },
      ],
      title: "¿Se puede operar ya?",
      question: "Antes de calcular nada: ¿cuáles se pueden operar directamente y en cuáles hay que igualar los denominadores primero?",
      groups: [
        { id: "ya", label: "Directamente" },
        { id: "igualar", label: "Antes hay que igualar" },
      ],
      items: [
        { id: "i1", text: "$\\frac{3}{8} + \\frac{1}{8}$", group: "ya" },
        { id: "i2", text: "$\\frac{2}{3} + \\frac{1}{6}$", group: "igualar" },
        { id: "i3", text: "$\\frac{5}{4} - \\frac{1}{4}$", group: "ya" },
        { id: "i4", text: "$\\frac{1}{2} + \\frac{1}{5}$", group: "igualar" },
        { id: "i5", text: "$\\frac{7}{10} - \\frac{3}{10}$", group: "ya" },
        { id: "i6", text: "$\\frac{3}{4} - \\frac{2}{3}$", group: "igualar" },
      ],
      hint: "Mira solo los denominadores de cada operación.",
      explanation:
        "Con el **mismo denominador** se operan los numeradores sin más. Si los denominadores son distintos (aunque uno sea múltiplo del otro), primero se pasan a un denominador común.",
    },
    {
      id: "tres-fracciones",
      type: "slide",
      help: [
        {
          label: "Con tres fracciones",
          message: "El m.c.m. se calcula con los tres denominadores a la vez, no de dos en dos.",
        },
        {
          label: "¿Cuándo resto y cuándo sumo?",
          message: "Después de reducir, respeta el signo de cada fracción: el denominador es común y los numeradores se operan en orden.",
        },
      ],
      title: "Tres fracciones, un solo m.c.m.",
      blocks: [
        {
          kind: "example",
          title: "$\\frac{1}{4} + \\frac{3}{5} - \\frac{1}{10}$",
          lines: [
            { math: "\\text{m.c.m.}(4, 5, 10) = 20" },
            { math: "\\frac{5}{20} + \\frac{12}{20} - \\frac{2}{20}", note: "fracciones equivalentes" },
            { math: "\\frac{5 + 12 - 2}{20} = \\frac{15}{20} = \\frac{3}{4}", note: "operamos y simplificamos" },
          ],
        },
        {
          kind: "warning",
          text: "Termina siempre simplificando: la respuesta es la fracción **irreducible**.",
        },
      ],
      visual: { kind: "anim", scene: "tabla-exponentes", params: { nums: [4, 5, 10], mode: "mcm" } },
    },
    {
      id: "enteros",
      type: "slide",
      help: [
        {
          label: "¿Por qué $2 = \\frac{2}{1}$?",
          message: "Porque dividir entre $1$ no cambia nada. Así el entero se puede igualar con las demás fracciones.",
        },
        {
          label: "Atajo mental",
          message: "Para pasar $2$ a sextos, multiplica $2 \\cdot 6$: $\\frac{12}{6}$.",
        },
      ],
      title: "Un número entero también es una fracción",
      blocks: [
        {
          kind: "definition",
          text: "Un entero se escribe como fracción con **denominador 1**: $2 = \\dfrac{2}{1}$. Después se reduce a común denominador como cualquier otra.",
        },
        {
          kind: "example",
          title: "$2 - \\frac{7}{3} + \\frac{5}{6}$",
          lines: [
            { math: "2 = \\frac{2}{1}\\ \\Rightarrow\\ \\text{m.c.m.}(1, 3, 6) = 6" },
            { math: "\\frac{12}{6} - \\frac{14}{6} + \\frac{5}{6} = \\frac{3}{6} = \\frac{1}{2}" },
          ],
        },
        {
          kind: "example",
          title: "Cálculo mental",
          lines: [{ math: "1 - \\frac{1}{4} = \\frac{4}{4} - \\frac{1}{4} = \\frac{3}{4}", note: "la unidad entera son $\\frac{4}{4}$" }],
        },
      ],
      visual: { kind: "anim", scene: "fraccion-equivalente", params: { a: 1, b: 1, c: 4 } },
    },
    {
      id: "mental",
      type: "fraction_pick",
      help: [
        {
          label: "¿Cuánto es la unidad en cuartos?",
          message: "La barra entera son $4$ cuartos. Escribe el $1$ como una fracción con ese denominador.",
        },
        {
          label: "Piénsalo como quitar un trozo",
          message: "Imagina una tableta de chocolate partida en $4$. Te comes un trozo: ¿cuántos quedan?",
        },
      ],
      title: "Cálculo mental",
      question:
        "La barra entera es $1$. Le quitamos $\\frac{1}{4}$: colorea lo que queda, $1 - \\frac{1}{4}$.",
      shape: "bar",
      numerator: 3,
      denominator: 4,
      hint: "La barra está partida en cuartos, así que la unidad son $\\frac{4}{4}$. ¿Cuántos cuartos quedan si quitas uno?",
      explanation: "$1 = \\dfrac{4}{4}$; $\\dfrac{4}{4} - \\dfrac{1}{4} = \\dfrac{3}{4}$: quedan $3$ de los $4$ cuartos.",
    },
    {
      id: "resta-en-la-hoja",
      type: "fraction_work",
      help: [
        {
          label: "¿Qué denominador común uso?",
          message: "Mira si uno de los denominadores ya es múltiplo del otro: entonces sirve ese mismo y solo cambia una fracción.",
        },
        {
          label: "¿Cómo sé si se puede simplificar?",
          message: "Busca un número que divida al numerador y al denominador del resultado. Si lo hay, divide los dos entre él.",
        },
      ],
      title: "Una resta, hasta el final",
      question: "Calcula $\\frac{5}{6} - \\frac{1}{2}$ línea a línea y termina con la fracción irreducible.",
      a: 5,
      b: 6,
      c: 1,
      d: 2,
      op: "-",
      hint: "El $6$ ya es múltiplo de $2$.",
      explanation: "$\\frac{5}{6} - \\frac{1}{2} = \\frac{5}{6} - \\frac{3}{6} = \\frac{2}{6} = \\frac{1}{3}$.",
    },
    {
      id: "check-suma",
      type: "fill_in_blank",
      help: [
        {
          label: "¿Por qué no sumo directamente?",
          message: "Medios y quintos son trozos de tamaños distintos. Antes de sumar hay que expresarlos con el mismo denominador.",
        },
        {
          label: "¿Qué denominador común uso?",
          message: "Uno que sea múltiplo de $2$ y de $5$. El más pequeño es el m.c.m.",
        },
        {
          label: "Quiero saber si es razonable",
          message: "$\\frac{1}{2} + \\frac{1}{5}$ es más que $\\frac{1}{2}$ y menos que $1$: el resultado queda entre medio y uno.",
        },
      ],
      title: "Ahora, sin guía",
      question: "Calcula $\\dfrac{1}{2} + \\dfrac{1}{5}$ (escribe la fracción, ya simplificada).",
      answerFormat: "fraction",
      correctAnswers: ["7/10"],
      hint: "Denominador común $10$: $\\frac{5}{10} + \\frac{2}{10}$.",
      explanation: "$\\dfrac{5}{10} + \\dfrac{2}{10} = \\dfrac{7}{10}$.",
      solution: { scene: "fraccion-suma-pasos", params: { a: 1, b: 2, c: 1, d: 5, op: "+" } },
    },
    {
      id: "botella",
      type: "predict",
      help: [
        {
          label: "¿Qué operación hago?",
          message: "Lo que queda es lo que había menos todo lo que se ha servido: una resta con varias partes.",
        },
        {
          label: "¿Cuánto se ha servido?",
          message: "Dos vasos de $\\frac{1}{4}$ l hacen $\\frac{2}{4}$ l. Simplifica antes de seguir y luego añade el botellín.",
        },
        {
          label: "Quiero saber si es razonable",
          message: "Se ha servido más de medio litro (los dos vasos) y algo más (el botellín): queda menos de medio litro.",
        },
      ],
      title: "Una botella de un litro",
      question:
        "Una botella tiene 1 litro de agua. Se llenan dos vasos de 1/4 de litro y un botellín de 1/3 de litro. ¿Qué fracción de litro queda en la botella?",
      mode: "choice",
      choices: [
        { id: "a", label: "$\\dfrac{1}{6}$ de litro" },
        {
          id: "b",
          label: "$\\dfrac{5}{6}$ de litro",
          incorrectFeedback:
            "Eso es lo que se ha **servido** ($\\frac{1}{2} + \\frac{1}{3}$), no lo que queda en la botella.",
        },
        {
          id: "c",
          label: "$\\dfrac{2}{3}$ de litro",
          incorrectFeedback:
            "Solo has quitado el botellín ($1 - \\frac{1}{3}$). Faltan los **dos** vasos de $\\frac{1}{4}$.",
        },
        {
          id: "d",
          label: "$\\dfrac{1}{2}$ de litro",
          incorrectFeedback:
            "Solo has quitado los dos vasos ($1 - \\frac{2}{4}$). Falta el botellín de $\\frac{1}{3}$.",
        },
      ],
      correctChoiceId: "a",
      shuffleChoices: true,
      explanation:
        "$1 - \\frac{2}{4} - \\frac{1}{3} = \\frac{12}{12} - \\frac{6}{12} - \\frac{4}{12} = \\frac{2}{12} = \\frac{1}{6}$ de litro.",
    },
  ],
};
