import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { calc, nums, pick, sort } from "@/data/lessons/tec1-helpers";

/** Ejercicios del tema 20 (historia y fundamentos geométricos). */
export const ejerciciosHistoriaDt1Lesson: InteractiveLesson = {
  slug: "ejercicios-historia-dt1",
  title: "5. Ejercicios del tema",
  subtitle: DT1_SUBTITLES[20],
  stage: { theme: "board" },
  steps: [
    calc("calc-hip", "Pitágoras", "Los catetos de un triángulo rectángulo miden 6 y 8 cm. ¿Cuánto mide la hipotenusa, en cm?", nums(10), "c = √(6² + 8²) = √100 = 10 cm.", "c² = a² + b²."),
    calc("calc-nudos", "La cuerda de doce nudos", "Con una cuerda de doce tramos iguales se forma un triángulo de lados 3, 4 y 5. ¿Cuántos tramos tiene el lado opuesto al ángulo recto?", nums(5), "El ángulo recto está entre los lados 3 y 4; el lado opuesto, la hipotenusa, tiene 5 tramos.", "El lado opuesto al ángulo recto es el mayor."),
    calc("calc-aureo", "Rectángulo áureo", "Un rectángulo áureo tiene el lado menor de 100 mm. ¿Cuánto mide el mayor, en mm? (un decimal)", nums(161.8, 162), "M = φ · m = 1,618 · 100 = 161,8 mm.", "φ ≈ 1,618."),
    calc("calc-raiz2", "Rectángulo √2", "Un rectángulo √2 tiene el lado menor de 210 mm. ¿Cuánto mide el mayor, en mm? (sin decimales)", nums(297), "210 · 1,414 = 297 mm: es el formato A4.", "Multiplica por √2 ≈ 1,414."),
    calc("calc-radio", "Radio del arco capaz", "El arco capaz de 30° sobre un segmento AB de 60 mm tiene radio R = AB / (2 · sen α). ¿Cuánto vale, en mm?", nums(60), "R = 60 / (2 · 0,5) = 60 mm.", "sen 30° = 0,5."),
    sort("clasifica-lugar", "¿Qué lugar geométrico?", "Asocia cada condición con su lugar geométrico.",
      [["cir", "Circunferencia", "cobalt"], ["med", "Mediatriz", "amber"], ["bis", "Bisectriz", "emerald"], ["cap", "Arco capaz", "rose"]],
      [["Puntos a 3 cm de O", "cir"], ["Puntos que equidistan de A y B", "med"], ["Centros de las circunferencias que pasan por A y B", "med"], ["Puntos que equidistan de los lados de un ángulo", "bis"], ["Puntos desde los que AB se ve bajo 45°", "cap"], ["Vértices de los triángulos de base AB y ángulo opuesto de 70°", "cap"]],
      "Cada condición se traduce en un lugar; la solución de un problema está en el corte de los lugares.",
    ),
    pick("check-tales", "Tales", "Un punto P está en la semicircunferencia de diámetro AB. ¿Cuánto mide el ángulo APB?",
      "90°, porque la semicircunferencia es el arco capaz del ángulo recto",
      [["60°", "Eso es el arco capaz de 60°, que no es una semicircunferencia."], ["180°", "P no está en el segmento AB."], ["Depende de dónde esté P", "Desde cualquier punto de la semicircunferencia, el ángulo es el mismo."]],
      "Propiedad atribuida a Tales: el ángulo inscrito en una semicircunferencia es recto.",
    ),
    pick("check-cortes", "Dos condiciones", "Dos lugares geométricos se cortan en dos puntos. ¿Qué significa para el problema?",
      "Que hay dos soluciones, y hace falta otro dato para elegir una",
      [["Que no hay solución", "Eso ocurre si no se cortan."], ["Que hay una sola solución", "Eso ocurre si solo se tocan (tangencia)."], ["Que el problema está mal planteado", "Tiene dos soluciones válidas."]],
      "Cada punto común cumple las dos condiciones.",
    ),
    pick("check-monge", "Geometría descriptiva", "¿Quién sistematizó en el siglo XVIII la geometría descriptiva, base del sistema diédrico?",
      "Gaspard Monge",
      [["Euclides", "Organizó la geometría griega en los Elementos."], ["Brunelleschi", "Formuló la perspectiva cónica en el Renacimiento."], ["Pitágoras", "Su teorema relaciona los lados del triángulo rectángulo."]],
      "Monge definió los objetos con dos proyecciones ortogonales.",
    ),
  ],
};
