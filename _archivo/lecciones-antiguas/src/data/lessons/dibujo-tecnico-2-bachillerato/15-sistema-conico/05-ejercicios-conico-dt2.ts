import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { calc, nums, pick, sort } from "@/data/lessons/tec1-helpers";

/** Ejercicios del tema 15 de Dibujo Técnico 2º Bachillerato (sistema cónico), separados de las lecciones de teoría. */
export const ejerciciosConicoDt2Lesson: InteractiveLesson = {
  slug: "ejercicios-conico-dt2",
  title: "5. Ejercicios del tema",
  subtitle: DT2_SUBTITLES[15],
  stage: { theme: "board" },
  steps: [
    calc("t15-07l3-calc-pf", "Punto de fuga", "Una arista horizontal forma 45° con el cuadro y el observador está a 10 cm de él. El punto de fuga está a x = d · dx / dy de la vertical del observador, con dx = dy. ¿Cuánto vale x, en cm?", nums(10), "Con dx = dy, x = d = 10 cm.", "La razón dx/dy es 1."),
    calc("t15-07l3-calc-pa", "Fugas", "¿Cuántos puntos de fuga horizontales tiene una caja girada respecto del cuadro (cónica oblicua)?", nums(2), "Dos: uno por cada dirección horizontal de sus aristas.", "Largo y ancho."),
    sort("t15-07l3-clasifica", "Elementos", "Asocia cada elemento con su función en el cónico.",
      [["lh", "Línea del horizonte", "cobalt"], ["lt", "Línea de tierra", "amber"], ["pf", "Punto de fuga", "emerald"]],
      [["Está a la altura de los ojos del observador", "lh"], ["Contiene los puntos de fuga de las rectas horizontales", "lh"], ["Intersección del cuadro con el geometral", "lt"], ["Sobre ella se miden las dimensiones reales", "lt"], ["Hacia él convergen las rectas paralelas", "pf"], ["Está sobre la línea del horizonte", "pf"]],
      "El horizonte es la altura de los ojos; la LT, la base del cuadro; los puntos de fuga, donde convergen las paralelas.",
    ),
    pick("t15-07l3-check", "Horizonte alto", "Si subes la línea del horizonte por encima del tejado, ¿qué verás?",
      "El tejado desde arriba",
      [["El tejado desde abajo", "Ocurre al bajar el horizonte."], ["Solo la fachada", "También se ven las aguas."], ["Nada cambia", "Cambia el punto de vista."]],
      "Con el horizonte alto, el observador está por encima y ve la cubierta.",
    ),
    calc("t15-05-distancia", "Punto de distancia", "El observador está a 6 m del cuadro. ¿A qué distancia del punto principal P están los puntos de distancia D y D′ sobre la L.H., en m (a la escala del dibujo)?", nums(6), "Las rectas a 45° fugan a la misma distancia de P que el observador del cuadro.", "Triángulo rectángulo isósceles."),
    calc("t15-05-altura", "Línea de horizonte", "El observador tiene los ojos a 1,60 m del suelo. ¿A qué altura sobre la L.T. se dibuja la L.H., en m a escala?", nums(1.6), "La L.H. está a la altura del ojo del observador sobre el geometral.", "Es la altura del punto de vista."),
    pick("t15-05-perp", "Rectas perpendiculares al cuadro", "¿Dónde fugan las rectas perpendiculares al plano del cuadro?",
      "En el punto principal P",
      [["En los puntos de distancia", "Esos son los de las rectas a 45°."], ["No tienen punto de fuga", "Las que no tienen fuga son las paralelas al cuadro."], ["En cualquier punto de la L.H.", "Todas fugan en el mismo punto."]],
      "La paralela por el ojo es el rayo principal, que corta al cuadro en P.",
    ),
    pick("t15-05-paralelas-cuadro", "Rectas paralelas al cuadro", "¿Cómo se dibujan las rectas paralelas al plano del cuadro?",
      "Paralelas a su dirección real: no tienen punto de fuga",
      [["Fugan en P", "Eso es para las perpendiculares."], ["Fugan en D", "Eso es para las de 45°."], ["Siempre verticales", "Solo si son verticales en el espacio."]],
      "Su punto del infinito está en el plano paralelo al cuadro por el ojo, que no corta al cuadro.",
    ),
    sort("t15-05-fugas", "¿Dónde fuga?", "Asocia cada recta horizontal con su punto de fuga.",
      [["p", "Punto principal P", "cobalt"], ["d", "Punto de distancia D", "amber"], ["f", "Otro punto de la L.H.", "emerald"]],
      [["Perpendicular al cuadro", "p"], ["Junta de un embaldosado frontal hacia el fondo", "p"], ["A 45° con el cuadro", "d"], ["Diagonal de un embaldosado frontal", "d"], ["A 30° con el cuadro", "f"], ["Arista de una caja girada", "f"]],
      "Todas las horizontales fugan en la línea de horizonte.",
    ),
  ],
};
