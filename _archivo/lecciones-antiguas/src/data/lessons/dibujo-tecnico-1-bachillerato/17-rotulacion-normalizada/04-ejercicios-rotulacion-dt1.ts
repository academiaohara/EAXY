import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { calc, nums, pick, sort } from "@/data/lessons/tec1-helpers";

/** Ejercicios del tema 17 (rotulación normalizada), con las Tablas 1 y 2 del libro. */
export const ejerciciosRotulacionDt1Lesson: InteractiveLesson = {
  slug: "ejercicios-rotulacion-dt1",
  title: "4. Ejercicios del tema",
  subtitle: DT1_SUBTITLES[17],
  stage: { theme: "board" },
  steps: [
    calc("calc-c", "Altura de las minúsculas", "En la escritura A, con una altura de mayúsculas h = 14 mm, ¿cuánto miden las minúsculas c, en mm?", nums(10), "c = (10/14) · 14 = 10 mm.", "c = (10/14) h."),
    calc("calc-d", "Anchura del trazo", "En la escritura B, ¿qué anchura de trazo d corresponde a h = 7 mm, en mm?", nums(0.7), "d = h/10 = 0,7 mm.", "En la escritura B, d = h/10."),
    calc("calc-a", "Espacio entre caracteres", "En la escritura A con h = 7 mm, ¿cuál es el espacio entre caracteres a, en mm?", nums(1), "a = (2/14) · 7 = 1 mm.", "a = (2/14) h."),
    calc("calc-b", "Interlínea", "En la escritura B con h = 5 mm, ¿cuál es el espacio mínimo entre líneas de apoyo b, en mm?", nums(7), "b = (14/10) · 5 = 7 mm.", "En la escritura B, b = (14/10) h."),
    calc("calc-serie", "La serie de alturas", "En la serie de alturas normalizadas, ¿qué altura sigue a 7 mm?", nums(10), "La serie es 2,5 · 3,5 · 5 · 7 · 10 · 14 · 20 mm: tras 7 viene 10.", "Cada altura es la anterior por √2, redondeada."),
    sort("clasifica-esc", "¿Escritura A o B?", "Asocia cada relación con su escritura.",
      [["a", "Escritura A (estrecha)", "cobalt"], ["b", "Escritura B (corriente)", "amber"]],
      [["d = h/14", "a"], ["c = (10/14) h", "a"], ["e = (6/14) h", "a"], ["d = h/10", "b"], ["c = (7/10) h", "b"], ["e = (6/10) h", "b"]],
      "La escritura A tiene el trazo más fino (h/14) y la B, más grueso (h/10).",
    ),
    pick("check-cursiva", "Escritura cursiva", "¿Cuánto se inclina la escritura cursiva normalizada?",
      "15° hacia la derecha",
      [["15° hacia la izquierda", "Se inclina hacia la derecha."], ["30° hacia la derecha", "Son 15°."], ["45°", "Sería demasiado inclinada; son 15°."]],
      "Las letras cursivas forman 75° con la línea de escritura: 15° respecto a la vertical.",
    ),
    pick("check-mayus", "Textos muy pequeños", "Un texto debe tener una altura máxima de 2,5 mm. ¿Cómo se escribe?",
      "Solo con mayúsculas, porque las minúsculas medirían menos de 2,5 mm",
      [["Con minúsculas de 2,5 mm", "Las minúsculas de esa escritura medirían menos de 2,5 mm."], ["Con letra cursiva", "La inclinación no cambia la altura."], ["No puede escribirse", "Puede, con mayúsculas."]],
      "Ni h ni c pueden ser menores de 2,5 mm.",
    ),
    pick("check-microfilm", "Apta para el microfilm", "¿Qué separación mínima debe haber entre dos líneas contiguas de un rótulo?",
      "El doble de la anchura del trazo (de la más ancha, si son distintas)",
      [["La anchura del trazo", "Es el doble."], ["Medio milímetro siempre", "Depende de la anchura del trazo."], ["La altura h de las mayúsculas", "Eso es mucho más que el mínimo."]],
      "Así las líneas no se confunden al microfilmar o reproducir el plano.",
    ),
    pick("check-pluma", "Rotular a mano", "¿Cómo se coge la plumilla de punta redonda para rotular a mano?",
      "Como un lápiz, inclinada unos 60° respecto al papel y con el platillo apoyado",
      [["Perpendicular al papel", "Así se usa la pluma de rotular con plantilla."], ["Muy tumbada, casi paralela al papel", "El platillo no apoyaría bien."], ["Inclinada hacia un lado", "Esa es la posición incorrecta de la Fig. 6."]],
      "Con el platillo completamente apoyado, el trazo sale uniforme.",
    ),
  ],
};
