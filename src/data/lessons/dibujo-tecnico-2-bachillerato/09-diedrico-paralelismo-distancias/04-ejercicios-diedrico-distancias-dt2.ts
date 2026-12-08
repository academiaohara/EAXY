import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { calc, nums, pick, sort } from "@/data/lessons/tec1-helpers";

/** Ejercicios del tema 9 de Dibujo Técnico 2º Bachillerato (sistema diédrico ii: paralelismo, perpendicularidad y distancias), separados de las lecciones de teoría. */
export const ejerciciosDiedricoDistanciasDt2Lesson: InteractiveLesson = {
  slug: "ejercicios-diedrico-distancias-dt2",
  title: "4. Ejercicios del tema",
  subtitle: DT2_SUBTITLES[9],
  stage: { theme: "board" },
  steps: [
    calc("t9-05l6-calc-d", "Distancia", "En la vista de frente, la recta se ve como el punto (0, 0) y el punto P como (3, 4). ¿Cuál es la distancia de P a la recta, en cm?", nums(5), "√(9 + 16) = 5 cm.", "Pitágoras con 3 y 4."),
    calc("t9-05l6-calc-n", "Número de cambios", "¿Cuántos cambios de plano se necesitan, en general, para ver una recta oblicua de punta?", nums(2), "Dos: uno para verla en verdadera magnitud y otro perpendicular a ella.", "Primero paralelo, luego perpendicular."),
    sort("t9-05l6-clasifica", "Resultado de cada vista", "Clasifica cada plano de proyección según cómo se ve la recta en él.",
      [["vm", "Verdadera magnitud", "cobalt"], ["pt", "De punta (un punto)", "amber"], ["obl", "Oblicua (acortada)", "emerald"]],
      [["Plano paralelo a la recta", "vm"], ["La recta es frontal en esa vista", "vm"], ["Plano perpendicular a la recta", "pt"], ["La recta se proyecta como un punto", "pt"], ["Plano oblicuo a la recta", "obl"], ["La proyección es más corta que la recta", "obl"]],
      "Paralelo: verdadera magnitud; perpendicular: de punta; oblicuo: acortada.",
    ),
    pick("t9-05l6-check", "Distancia verdadera", "¿Por qué en la vista de punta se ve la distancia de P a la recta en verdadera magnitud?",
      "Porque el segmento perpendicular a la recta es paralelo al plano de proyección",
      [["Porque la recta es horizontal", "No lo es."], ["Porque se conserva la cota", "No es la razón."], ["Porque P está sobre la recta", "No lo está."]],
      "Al ser el plano perpendicular a la recta, el segmento perpendicular a ella queda paralelo al plano.",
    ),
    calc("t9-04-dos-puntos", "Distancia entre dos puntos", "La proyección horizontal de un segmento mide 40 mm y la diferencia de cotas de sus extremos es 30 mm. ¿Cuál es su verdadera magnitud, en mm?", nums(50), "Hipotenusa del triángulo: √(40² + 30²) = 50 mm.", "Teorema de Pitágoras con la proyección y la diferencia de cotas."),
    calc("t9-04-lt", "Distancia a la L.T.", "Actividad 15: un punto tiene alejamiento 3 y cota 4 unidades. ¿A qué distancia está de la L.T.?", nums(5), "En la vista de perfil, la distancia es la hipotenusa: √(3² + 4²) = 5.", "Cota y alejamiento son los catetos."),
    calc("t9-04-puntos-lt", "Puntos de la L.T. a una distancia", "Actividad 12: ¿a qué distancia del pie de P(3, 4) sobre la L.T. están los puntos de la L.T. que distan 6 unidades de P? (dos decimales)", nums(3.32, 3.317), "La distancia de P a la L.T. es 5; sobre la L.T.: √(6² − 5²) = √11 ≈ 3,32. Hay dos puntos, uno a cada lado.", "Otro triángulo rectángulo con hipotenusa 6."),
    pick("t9-04-planos-par", "Planos paralelos", "¿Cómo se reconocen en diédrico dos planos paralelos?",
      "Por tener paralelas sus trazas del mismo nombre",
      [["Por tener las trazas perpendiculares", "Eso no indica paralelismo."], ["Por cortarse en el mismo punto N", "Entonces se cortan según una recta que pasa por N."], ["Por tener las trazas simétricas", "Eso indica que son perpendiculares a un bisector."]],
      "El PH y el PV los cortan según rectas paralelas: α₁ ∥ β₁ y α₂ ∥ β₂.",
    ),
    pick("t9-04-perp", "Recta perpendicular a un plano", "Una recta es perpendicular al plano α. ¿Qué cumplen sus proyecciones?",
      "r' es perpendicular a α₁ y r'' a α₂",
      [["r' es paralela a α₁", "Eso indicaría que la recta es paralela al plano."], ["r'' es paralela a la L.T.", "Solo si fuera horizontal."], ["Nada en particular", "El teorema de las tres perpendiculares lo garantiza."]],
      "Teorema de las tres perpendiculares.",
    ),
    sort("t9-04-esquema", "¿Qué esquema?", "Asocia cada distancia con el esquema de operaciones en el espacio.",
      [["pl", "Punto a plano", "cobalt"], ["re", "Punto a recta", "amber"], ["pp", "Planos paralelos", "emerald"]],
      [["Perpendicular al plano por el punto e intersección", "pl"], ["Plano perpendicular a la recta por el punto e intersección", "re"], ["Recta perpendicular a los dos planos y sus dos intersecciones", "pp"], ["Se puede ver la recta de punta con cambios de plano", "re"]],
      "Todas acaban en la verdadera magnitud de un segmento.",
    ),
  ],
};
