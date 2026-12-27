import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { calc, nums, pick, sort } from "@/data/lessons/tec1-helpers";

/** Ejercicios del tema 8 de Dibujo Técnico 2º Bachillerato (sistema diédrico i: intersecciones), a partir de las actividades del libro. */
export const ejerciciosInterseccionesDt2Lesson: InteractiveLesson = {
  slug: "ejercicios-intersecciones-dt2",
  title: "5. Ejercicios del tema",
  subtitle: DT2_SUBTITLES[8],
  stage: { theme: "board" },
  steps: [
    calc("t8-horizontal", "Plano horizontal", "Un plano horizontal de cota 35 mm corta a un plano oblicuo. ¿A qué cota está toda la recta intersección, en mm?", nums(35), "La intersección está en el plano horizontal: es una horizontal del plano oblicuo de cota 35 mm.", "Todos los puntos de un plano horizontal tienen la misma cota."),
    calc("t8-afinidad", "Pares de puntos", "Para hallar la proyección horizontal de una figura plana por afinidad, ¿cuántos puntos hay que obtener antes con una recta del plano (horizontal o frontal)?", nums(1), "Con el eje y la dirección de afinidad basta un par de puntos afines; los demás salen por afinidad.", "Una afinidad queda definida por eje, dirección y un par de puntos."),
    pick("t8-proy-h", "Dos proyectantes horizontales", "Actividad 2: ¿qué recta es la intersección de dos planos proyectantes horizontales?",
      "Una recta vertical (perpendicular al plano horizontal)",
      [["Una recta horizontal", "Los dos planos son perpendiculares al PH: su intersección también."], ["Una recta de perfil", "Solo si los planos son de perfil."], ["Una recta paralela a la L.T.", "Eso pasa con planos paralelos a la L.T."]],
      "Su proyección horizontal es el punto donde se cortan α₁ y β₁.",
    ),
    pick("t8-proy-v", "Dos proyectantes verticales", "Actividad 3: ¿y la intersección de dos planos proyectantes verticales?",
      "Una recta de punta (perpendicular al plano vertical)",
      [["Una recta vertical", "Esa es la de dos proyectantes horizontales."], ["Una frontal", "Los planos son perpendiculares al PV, y la recta también."], ["No se cortan", "Siempre se cortan, salvo que sean paralelos."]],
      "Su proyección vertical es el punto donde se cortan α₂ y β₂.",
    ),
    sort("t8-casos", "¿Qué recta sale?", "Asocia cada intersección con el tipo de recta que se obtiene.",
      [["hor", "Horizontal", "cobalt"], ["fro", "Frontal", "amber"], ["per", "De perfil", "emerald"], ["lt", "Paralela a la L.T.", "rose"]],
      [["Plano oblicuo con plano horizontal", "hor"], ["Su proyección vertical es paralela a la L.T.", "hor"], ["Plano oblicuo con plano frontal", "fro"], ["Su proyección horizontal es paralela a la L.T.", "fro"], ["Plano oblicuo con plano de perfil", "per"], ["Sus dos proyecciones en una perpendicular a la L.T.", "per"], ["Dos planos paralelos a la L.T.", "lt"]],
      "El plano especial impone la dirección de la intersección.",
    ),
    pick("t8-metodo", "Recta y plano", "Para hallar el punto donde una recta corta a un plano, ¿qué plano auxiliar conviene usar?",
      "Un plano proyectante que contenga a la recta",
      [["El plano horizontal de proyección", "No contiene a la recta."], ["Un plano paralelo al dado", "No corta a la recta en el punto buscado."], ["Cualquier plano de perfil", "Solo sirve si la recta es de perfil."]],
      "Con un proyectante, una proyección de la intersección coincide con su traza y con la de la recta: solo falta la otra.",
    ),
    pick("t8-segundo", "Segundo bisector", "Los puntos de la intersección de un plano con el segundo bisector...",
      "tienen sus dos proyecciones confundidas",
      [["tienen cota igual a cero", "Esos son los del plano horizontal."], ["están todos en la L.T.", "Solo el punto N."], ["son simétricos respecto de la L.T.", "Eso pasa en el primer bisector."]],
      "En el segundo bisector cota y alejamiento son iguales y de signo contrario: al abatir, las proyecciones caen en el mismo sitio.",
    ),
  ],
};
