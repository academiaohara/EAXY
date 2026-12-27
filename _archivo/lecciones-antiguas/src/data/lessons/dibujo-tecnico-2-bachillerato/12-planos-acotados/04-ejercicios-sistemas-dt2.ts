import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { calc, nums, pick, sort } from "@/data/lessons/tec1-helpers";

/** Ejercicios del tema 12 de Dibujo Técnico 2º Bachillerato (sistema de planos acotados), separados de las lecciones de teoría. */
export const ejerciciosSistemasDt2Lesson: InteractiveLesson = {
  slug: "ejercicios-sistemas-dt2",
  title: "4. Ejercicios del tema",
  subtitle: DT2_SUBTITLES[12],
  stage: { theme: "board" },
  steps: [
    calc("t12-07l4-calc-y", "Desmonte", "Terreno a 10 m de cota con pendiente 0,2. La plataforma está a 7 m y el talud tiene pendiente 1. La distancia horizontal al pie es y = (10 − 7) / (1 − 0,2), en metros. (dos decimales)", nums(3.75), "3 / 0,8 = 3,75 m.", "Diferencia de cotas dividida por (s − pt)."),
    calc("t12-07l4-calc-t", "Terraplén", "Terreno a 10 m con pendiente 0,2; plataforma a 13 m; talud de pendiente 1. y = (13 − 10) / (1 + 0,2), en metros:", nums(2.5), "3 / 1,2 = 2,5 m.", "Diferencia de cotas dividida por (s + pt)."),
    calc("t12-07l4-calc-ang", "Ángulo del talud", "Un talud de pendiente 1 (1:1), ¿qué ángulo forma con el horizontal, en grados?", nums(45), "atan(1) = 45°.", "Tangente igual a 1."),
    sort("t12-07l4-clasifica", "Desmonte o terraplén", "Clasifica cada situación.",
      [["des", "Desmonte", "cobalt"], ["ter", "Terraplén", "amber"]],
      [["Plataforma por debajo del terreno", "des"], ["Se excava y se retira tierra", "des"], ["El talud sube hasta el terreno", "des"], ["Plataforma por encima del terreno", "ter"], ["Se rellena con tierra", "ter"], ["El talud baja hasta el terreno", "ter"]],
      "Debajo del terreno se excava; encima, se rellena.",
    ),
    pick("t12-07l4-check", "Pie del talud", "¿Dónde termina un talud?",
      "Donde su cota coincide con la del terreno",
      [["Donde se acaba la plataforma", "Ahí empieza."], ["Siempre a 1 m del borde", "Depende de la pendiente."], ["En la curva de nivel más alta", "No necesariamente."]],
      "El pie del talud está en la intersección con el terreno: la línea de ceros.",
    ),
    calc("t12-04-pendiente", "Pendiente e intervalo", "Una recta tiene pendiente p = 2/3. ¿Cuánto mide su intervalo, en las unidades del dibujo? (un decimal)", nums(1.5), "El intervalo es el inverso de la pendiente: i = 1/p = 3/2 = 1,5.", "Pendiente e intervalo son números inversos."),
    calc("t12-04-desnivel", "Desnivel", "Los puntos P(9) y C(−3) están en el dibujo. ¿Cuál es su desnivel, en unidades?", nums(12), "9 − (−3) = 12.", "Diferencia algebraica de cotas."),
    calc("t12-04-porcentaje", "Pendiente en tanto por ciento", "Dos puntos de una recta distan 100 m en proyección y su desnivel es de 14 m. ¿Cuál es la pendiente, en %?", nums(14), "p = 14/100 = 0,14 = 14 %.", "Desnivel entre distancia horizontal."),
    calc("t12-04-talud", "Talud de desmonte", "Un talud de desmonte tiene pendiente 10/6. ¿Cuánto mide su intervalo para una equidistancia de 1 m, en m? (dos decimales)", nums(0.6), "i = 1/p = 6/10 = 0,6 m.", "Inverso de la pendiente."),
    pick("t12-04-gotera", "Arista o gotera", "En una cubierta, dos faldones cuyas cotas aumentan al alejarse de su intersección forman...",
      "una gotera (limahoya)",
      [["una arista (limatesa)", "En la arista las cotas aumentan hacia la intersección."], ["una cumbrera horizontal siempre", "Solo si los aleros son paralelos y de igual pendiente."], ["un plano horizontal", "Son faldones inclinados."]],
      "Por la gotera escurre el agua: es un valle entre los dos faldones.",
    ),
  ],
};
