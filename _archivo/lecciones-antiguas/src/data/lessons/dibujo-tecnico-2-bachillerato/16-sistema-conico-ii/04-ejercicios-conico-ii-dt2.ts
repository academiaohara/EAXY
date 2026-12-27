import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { calc, nums, pick, sort } from "@/data/lessons/tec1-helpers";

/** Ejercicios del tema 16 de Dibujo Técnico 2º Bachillerato (sistema cónico ii: poliedros, revolución, exteriores e interiores), a partir de las actividades del libro. */
export const ejerciciosConicoIiDt2Lesson: InteractiveLesson = {
  slug: "ejercicios-conico-ii-dt2",
  title: "4. Ejercicios del tema",
  subtitle: DT2_SUBTITLES[16],
  stage: { theme: "board" },
  steps: [
    calc("t16-metrico", "Punto métrico", "Un punto de fuga F está a 80 mm del punto principal P y el observador a 150 mm del cuadro. ¿A qué distancia de F está su punto métrico M, en mm? (redondeado a entero)", nums(170), "FM = √(80² + 150²) = 170 mm: la distancia de F al ojo.", "Pitágoras con PF y la distancia del observador."),
    calc("t16-altura", "Altura en el cuadro", "Una arista vertical de 2,4 m toca el cuadro. Con la escala 1:50, ¿cuánto mide en la perspectiva, en mm?", nums(48), "En el cuadro las medidas son reales a escala: 2400/50 = 48 mm.", "Lo que está en el cuadro no se reduce."),
    calc("t16-fugas", "Puntos de fuga de una caja", "Una caja tiene sus aristas horizontales a 30° y a 60° con el cuadro y el observador está a 100 mm de él. ¿A qué distancia de P fuga la dirección de 30°, en mm? (un decimal)", nums(173.2, 173.21), "F está a d · cot 30° = 100 · 1,732 ≈ 173,2 mm de P.", "PF = d / tg α."),
    pick("t16-visuales", "Método de las visuales", "En el método de las visuales, ¿qué da la posición horizontal de cada punto en la perspectiva?",
      "El corte de la visual (en planta) con la traza del cuadro",
      [["La distancia del punto a la L.T.", "Eso influye en la altura aparente, no en la posición horizontal."], ["Su cota", "La cota se lleva aparte con las escalas o los puntos de fuga."], ["El punto principal", "Solo es el punto de fuga de las perpendiculares al cuadro."]],
      "Luego se sube con una vertical y se busca su altura.",
    ),
    pick("t16-interior", "Perspectiva de interiores", "En la perspectiva frontal de una habitación, ¿qué pared se ve sin deformar?",
      "La del fondo, paralela al cuadro",
      [["Las laterales", "Sus aristas horizontales fugan en P."], ["El suelo", "Sus juntas hacia el fondo fugan en P."], ["Ninguna", "La paralela al cuadro conserva su forma, solo reducida."]],
      "Las figuras paralelas al cuadro se ven semejantes a la real.",
    ),
    sort("t16-metodos", "¿Qué se usa?", "Asocia cada recurso con lo que permite hacer.",
      [["vis", "Visuales en planta", "cobalt"], ["met", "Puntos métricos", "amber"], ["dis", "Puntos de distancia", "emerald"]],
      [["Situar un punto conocida su planta", "vis"], ["Pasar del diédrico a la cónica", "vis"], ["Medir sobre rectas que fugan en F", "met"], ["Perspectiva oblicua con dos fugas", "met"], ["Medir profundidades en perspectiva frontal", "dis"], ["Trazar la diagonal de un embaldosado", "dis"]],
      "Son tres formas de llevar medidas reales a la perspectiva.",
    ),
  ],
};
