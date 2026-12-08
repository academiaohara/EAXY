import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { calc, nums, pick, sort } from "@/data/lessons/tec1-helpers";

/** Ejercicios del tema 6 de Dibujo Técnico 2º Bachillerato (curvas técnicas), a partir de las actividades del libro. */
export const ejerciciosCurvasTecnicasDt2Lesson: InteractiveLesson = {
  slug: "ejercicios-curvas-tecnicas-dt2",
  title: "4. Ejercicios del tema",
  subtitle: DT2_SUBTITLES[6],
  stage: { theme: "board" },
  steps: [
    calc("t6-arcada", "Anchura de la arcada", "Una ruleta de radio 20 mm rueda sobre una recta. ¿Cuánto mide la base de una arcada de la cicloide, en mm? (un decimal)", nums(125.7, 125.66), "La anchura es la longitud de la ruleta: 2π · 20 ≈ 125,7 mm.", "Una vuelta completa de la ruleta."),
    calc("t6-altura", "Altura de la cicloide", "¿Qué altura máxima alcanza la cicloide de una ruleta de radio 20 mm, en mm?", nums(40), "El punto llega a lo más alto de la ruleta: 2r = 40 mm.", "El diámetro de la ruleta."),
    calc("t6-epi-n", "Ángulo de una arcada", "La base de una epicicloide tiene radio 90 mm y la ruleta, 30 mm. ¿Qué ángulo central de la base abarca una arcada, en grados?", nums(120), "n = 360° · r/R = 360° · 30/90 = 120°.", "Regla de tres entre las longitudes de las dos circunferencias."),
    calc("t6-epi-arcadas", "Arcadas de la epicicloide", "Con esa base (R = 90 mm) y esa ruleta (r = 30 mm), ¿cuántas arcadas tiene la epicicloide completa?", nums(3), "360°/120° = 3: la curva se cierra con tres arcadas.", "Divide 360° entre el ángulo de una arcada."),
    calc("t6-envolvente", "Hilo desenrollado", "Se desenrolla un hilo de una circunferencia de radio 40 mm. Tras un cuarto de vuelta, ¿cuánto mide el tramo recto del hilo, en mm? (un decimal)", nums(62.8, 62.83), "Mide el arco desenrollado: 2π · 40 / 4 ≈ 62,8 mm.", "La cuarta parte de la longitud de la circunferencia."),
    pick("t6-hipo-diametro", "Hipocicloide recta", "Si el radio de la ruleta es la mitad del de la base, ¿qué describe el punto en la hipocicloide?",
      "Un diámetro de la base: un segmento recto",
      [["Una circunferencia", "Ese sería el centro de la ruleta."], ["Una cicloide", "La base es una circunferencia, no una recta."], ["Un lazo", "Los lazos aparecen en las curvas alargadas."]],
      "Con r = R/2, la hipocicloide degenera en un diámetro: es el mecanismo de La Hire.",
    ),
    sort("t6-tipos", "¿Qué curva cíclica?", "Asocia cada situación con la curva que se obtiene.",
      [["ci", "Cicloide", "cobalt"], ["epi", "Epicicloide", "amber"], ["hipo", "Hipocicloide", "emerald"], ["env", "Envolvente", "rose"]],
      [["La ruleta rueda sobre una recta", "ci"], ["Una rueda de bicicleta y la válvula", "ci"], ["La ruleta rueda por fuera de la base", "epi"], ["La ruleta rueda por dentro de la base", "hipo"], ["Una recta rueda sobre la circunferencia", "env"], ["Hilo tenso que se desenrolla", "env"]],
      "La base y la ruleta deciden la curva.",
    ),
    pick("t6-acortada", "Acortada o alargada", "El punto generador está unido a la ruleta, pero fuera de ella. ¿Qué curva describe?",
      "La alargada, que forma lazos",
      [["La acortada", "La acortada es la del punto interior."], ["La normal", "La normal es la del punto de la circunferencia."], ["Una envolvente", "La ruleta es una circunferencia, no una recta."]],
      "Un punto exterior pasa por debajo de la base y forma un lazo en cada vuelta.",
    ),
  ],
};
