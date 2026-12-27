import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { calc, nums, pick, sort } from "@/data/lessons/tec1-helpers";

/** Ejercicios del tema 21 (sistema cónico), separados de las lecciones de teoría. */
export const ejerciciosConicoDt1Lesson: InteractiveLesson = {
  slug: "ejercicios-conico-dt1",
  title: "4. Ejercicios del tema",
  subtitle: DT1_SUBTITLES[21],
  stage: { theme: "board" },
  steps: [
    calc("calc-red", "Reducción", "El observador está a d = 10 cm del cuadro. Un punto situado a 10 cm por detrás del cuadro, ¿qué factor de reducción tiene? (d/(d + y))", nums(0.5), "10/(10 + 10) = 0,5.", "Divide d entre d + y."),
    calc("calc-x", "Posición lateral", "Con ese factor, un punto de x = 6 cm, ¿en qué x′ se proyecta sobre el cuadro, en cm?", nums(3), "x′ = 6 · 0,5 = 3 cm.", "Multiplica por el factor."),
    calc("calc-z", "Altura", "El ojo está a h = 2 cm sobre el geometral. Un punto del geometral (z = 0) a 10 cm por detrás del cuadro se proyecta a z′ = h + (z − h)·0,5. ¿Cuánto vale z′, en cm?", nums(1), "z′ = 2 + (0 − 2)·0,5 = 1 cm: sube hacia el horizonte.", "El punto se acerca a la línea del horizonte."),
    sort("clasifica-conico", "¿Qué elemento es?", "Asocia cada descripción con el elemento del sistema cónico.",
      [["lh", "Línea del horizonte", "cobalt"], ["lt", "Línea de tierra", "amber"], ["p", "Punto principal", "emerald"], ["v", "Punto de vista", "rose"]],
      [["Está a la altura de los ojos del observador", "lh"], ["Corte del plano horizontal del observador con el cuadro", "lh"], ["Corte del geometral con el cuadro", "lt"], ["Donde se apoya el dibujo", "lt"], ["Proyección del punto de vista sobre el cuadro", "p"], ["Punto de fuga de las rectas perpendiculares al cuadro", "p"], ["El ojo del observador", "v"]],
      "Cada elemento tiene su plano de referencia.",
    ),
    pick("check-fuga", "Líneas de fuga", "¿Qué ocurre con las aristas perpendiculares al cuadro en una perspectiva frontal?",
      "Convergen en el punto principal P de la línea del horizonte",
      [["Se dibujan paralelas", "Solo las paralelas al cuadro."], ["Convergen en la línea de tierra", "Fugan sobre el horizonte."], ["Se dibujan en verdadera magnitud", "Se reducen con la distancia."]],
      "El punto de fuga de las rectas perpendiculares al cuadro es la proyección del ojo: el punto principal.",
    ),
    calc("calc-f1", "Punto de fuga F₁", "Con d = 10 cm y θ = 30°, F₁ = d·cotθ. ¿Cuánto vale, en cm? (dos decimales)", nums(17.32, 17.3205), "10 · 1,732 = 17,32 cm.", "cot 30° = √3."),
    calc("calc-f2", "Punto de fuga F₂", "Para ese caso, F₂ = −d·tanθ. ¿A qué distancia del punto principal está, en cm? (valor absoluto, dos decimales)", nums(5.77, 5.7735), "10 · 0,5774 = 5,77 cm, al otro lado.", "tg 30° = 0,5774."),
    calc("calc-45", "A 45°", "Si la caja forma 45° con el cuadro y d = 10 cm, ¿a qué distancia del punto principal está cada punto de fuga, en cm?", nums(10), "d·cot45° = d·tan45° = 10 cm, simétricos.", "tan 45° = 1."),
    sort("clasifica-persp", "¿Frontal u oblicua?", "Clasifica cada característica.",
      [["fro", "Frontal", "cobalt"], ["obl", "Oblicua", "amber"]],
      [["Una cara paralela al cuadro", "fro"], ["Un solo punto de fuga", "fro"], ["Aristas de fondo fugan al punto principal", "fro"], ["Dos puntos de fuga en la línea del horizonte", "obl"], ["La caja está girada respecto al cuadro", "obl"], ["Ninguna cara es paralela al cuadro", "obl"]],
      "El número de puntos de fuga depende de cómo está orientado el objeto.",
    ),
    pick("check-vert", "Verticales", "En una perspectiva oblicua con el horizonte a la altura de los ojos, ¿cómo se dibujan las aristas verticales?",
      "Verticales y paralelas entre sí, porque son paralelas al cuadro",
      [["Convergentes en un tercer punto de fuga", "Eso ocurriría si el cuadro estuviese inclinado."], ["Horizontales", "Siguen siendo verticales."], ["Fugan al punto principal", "Solo las perpendiculares al cuadro."]],
      "Una recta paralela al cuadro no tiene punto de fuga.",
    ),
    pick("check-distancia", "Punto de distancia", "¿Para qué sirve el punto de distancia D en la perspectiva frontal?",
      "Para medir profundidades: las rectas horizontales a 45° con el cuadro fugan a él",
      [["Para medir alturas", "Las alturas se miden en verdadera magnitud en el cuadro."], ["Es el punto de fuga de las verticales", "Las verticales no tienen punto de fuga."], ["Marca la posición del observador en el geometral", "Está en la línea del horizonte, a la distancia d de P."]],
      "D está sobre la LH a la distancia principal d del punto P.",
    ),
  ],
};
