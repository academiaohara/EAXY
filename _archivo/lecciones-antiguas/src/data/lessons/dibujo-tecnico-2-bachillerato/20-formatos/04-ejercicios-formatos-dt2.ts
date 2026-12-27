import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { calc, nums, pick, sort } from "@/data/lessons/tec1-helpers";

/** Ejercicios del tema 20 de Dibujo Técnico 2º Bachillerato (formatos, plegado y archivo de planos), a partir de las actividades del libro. */
export const ejerciciosFormatosDt2Lesson: InteractiveLesson = {
  slug: "ejercicios-formatos-dt2",
  title: "4. Ejercicios del tema",
  subtitle: DT2_SUBTITLES[20],
  stage: { theme: "board" },
  steps: [
    calc("t20-a2", "Medidas del A2", "El A0 mide 841 × 1189 mm. ¿Cuánto mide el lado mayor del A2, en mm?", nums(594), "A1 = 594 × 841 y A2 = 420 × 594: cada formato es la mitad del anterior.", "Parte el A0 por la mitad dos veces."),
    calc("t20-alargado", "Formato alargado", "¿Cuánto mide el lado largo del formato A3 × 4, en mm? (A3 = 297 × 420)", nums(1189), "Se multiplica el lado menor del A3: 4 · 297 = 1188 ≈ 1189 mm, que coincide con el lado del A0.", "Multiplica 297 por 4."),
    pick("t20-margen", "Márgenes", "¿Qué anchura mínima de margen se recomienda en un formato A1?",
      "20 mm",
      [["10 mm", "Es la de los formatos A2, A3 y A4."], ["5 mm", "Es demasiado poco para sujetarlo al reproducir."], ["50 mm", "Es mucho más de lo necesario."]],
      "A0 y A1, 20 mm; A2, A3 y A4, 10 mm.",
    ),
    pick("t20-centrado", "Señales de centrado", "¿Para qué sirven las señales de centrado?",
      "Para colocar el plano centrado al reproducirlo o microfilmarlo",
      [["Para indicar por dónde se dobla", "El plegado sigue sus propias medidas (210 y 185 mm)."], ["Para cortar el papel", "Eso son las señales de corte, en las esquinas."], ["Para medir la escala", "Eso es la graduación métrica."]],
      "Son cuatro trazos gruesos en los extremos de los ejes de simetría de la hoja.",
    ),
    pick("t20-plegado", "Plegado a A4", "Al plegar un plano para archivarlo en una carpeta A4, ¿qué debe quedar siempre a la vista?",
      "El cuadro de rotulación",
      [["El margen izquierdo", "Queda libre para el archivo, pero lo que se ve delante es el cuadro."], ["La graduación métrica", "No hace falta que se vea."], ["El centro del dibujo", "El dibujo queda dentro del paquete."]],
      "El plano se dobla en acordeón hasta 210 × 297 con el cuadro de rotulación delante.",
    ),
    sort("t20-archivo", "¿Qué sistema de archivo?", "Asocia cada descripción con su sistema de archivo.",
      [["ver", "Vertical", "cobalt"], ["hor", "Horizontal", "amber"], ["rol", "En rollos", "emerald"], ["car", "Carpetas colgantes", "rose"]],
      [["Planos colgados extendidos de unas varillas", "ver"], ["Planos apilados en bandejas que se deslizan", "hor"], ["Cada proyecto enrollado dentro de un tubo", "rol"], ["Planos doblados a A4 en carpetas que cuelgan de barras", "car"]],
      "Hoy el más usado es el de carpetas colgantes.",
    ),
  ],
};
