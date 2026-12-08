import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { calc, nums, pick, sort } from "@/data/lessons/tec1-helpers";

/** Ejercicios del tema 14 de Dibujo Técnico 2º Bachillerato (perspectiva caballera), separados de las lecciones de teoría. */
export const ejerciciosCaballeraDt2Lesson: InteractiveLesson = {
  slug: "ejercicios-caballera-dt2",
  title: "5. Ejercicios del tema",
  subtitle: DT2_SUBTITLES[14],
  stage: { theme: "board" },
  steps: [
    calc("t14-07l2-calc-area", "Razón de áreas", "Con α = 30° y k = 0,5 en la cara superior (plano XY), la razón de áreas k · sen α vale:", nums(0.25), "0,5 · sen 30° = 0,5 · 0,5 = 0,25.", "sen 30° = 0,5."),
    calc("t14-07l2-calc-lat", "Cara lateral", "Con α = 60° y k = 0,5 en la cara lateral (plano YZ), la razón de áreas k · cos α vale:", nums(0.25), "0,5 · cos 60° = 0,5 · 0,5 = 0,25.", "cos 60° = 0,5."),
    sort("t14-07l2-clasifica", "¿Cómo se ve?", "Clasifica cada figura de un cubo en caballera según se vea sin deformar o deformada.",
      [["sin", "Sin deformar", "cobalt"], ["def", "Deformada", "amber"]],
      [["Circunferencia en la cara frontal", "sin"], ["Cuadrado en la cara frontal", "sin"], ["Ángulos de la cara frontal", "sin"], ["Circunferencia en la cara superior", "def"], ["Cuadrado en la cara lateral", "def"], ["Ángulos de la cara superior", "def"]],
      "Solo el plano paralelo al cuadro se conserva.",
    ),
    pick("t14-07l2-check", "Caras con círculos", "En una pieza con un agujero circular grande, ¿en qué cara conviene colocarlo en caballera?",
      "En la cara frontal",
      [["En la cara superior", "Se vería como elipse."], ["En la cara lateral", "También se deforma."], ["Es indiferente", "No lo es."]],
      "La cara frontal se dibuja en verdadera forma: la circunferencia sale como tal.",
    ),
    calc("t14-05-reduccion", "Coeficiente de reducción", "Con μ = 0,5, una arista de 60 mm paralela al eje Y, ¿cuánto mide en la perspectiva, en mm?", nums(30), "60 · 0,5 = 30 mm. Las medidas paralelas a X y Z no se reducen.", "Solo se reduce lo que es paralelo a Y."),
    calc("t14-05-diagonal", "Diagonal de un cubo", "Un cubo de 40 mm en caballera con μ = 0,5 y φ = 135°. ¿Cuánto mide en el dibujo la diagonal de la cara superior que va de delante-derecha a detrás-izquierda, en mm? (un decimal)", nums(29.5, 29.47), "En el dibujo: horizontal 40 − 20·cos 45° ≈ 25,86 y vertical 20·sen 45° ≈ 14,14 → √(25,86² + 14,14²) ≈ 29,5 mm.", "Suma los vectores de X y de Y reducido."),
    pick("t14-05-caras", "Caras en verdadera forma", "En perspectiva caballera, ¿qué caras de un cuerpo se ven en verdadera forma?",
      "Las paralelas al plano ZOX, el del cuadro",
      [["Las paralelas a XOY", "Ese plano se deforma por la reducción en Y."], ["Ninguna", "Las del plano del cuadro no se deforman."], ["Todas", "Las que tienen medidas en Y se reducen."]],
      "Por eso se colocan en ese plano las caras con circunferencias.",
    ),
    pick("t14-05-interseccion", "Recta y pirámide", "Para hallar dónde una recta atraviesa una pirámide, ¿por dónde se hace pasar el plano auxiliar?",
      "Por la recta y por el vértice de la pirámide",
      [["Por la recta y paralelo a la base", "Cortaría según un polígono, sin ventaja."], ["Por la base", "No contiene a la recta."], ["Por el eje Z", "No tiene por qué contener a la recta."]],
      "Un plano por el vértice corta a la pirámide según dos generatrices: los cortes con la recta son inmediatos.",
    ),
    sort("t14-05-trazas", "¿Qué traza?", "Asocia cada traza con el plano coordenado donde está.",
      [["h", "Plano XOY", "cobalt"], ["v", "Plano ZOX", "amber"], ["p", "Plano ZOY", "emerald"]],
      [["Traza horizontal H de una recta", "h"], ["α₁ de un plano", "h"], ["Traza vertical V de una recta", "v"], ["α₂ de un plano", "v"], ["α₃ de un plano", "p"], ["Traza de perfil W de una recta", "p"]],
      "Cada traza es la intersección con uno de los planos del triedro.",
    ),
  ],
};
