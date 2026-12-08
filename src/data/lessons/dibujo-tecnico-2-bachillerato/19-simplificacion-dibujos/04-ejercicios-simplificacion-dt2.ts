import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { calc, nums, pick, sort } from "@/data/lessons/tec1-helpers";

/** Ejercicios del tema 19 de Dibujo Técnico 2º Bachillerato (simplificación de dibujos), a partir de las actividades del libro. */
export const ejerciciosSimplificacionDt2Lesson: InteractiveLesson = {
  slug: "ejercicios-simplificacion-dt2",
  title: "4. Ejercicios del tema",
  subtitle: DT2_SUBTITLES[19],
  stage: { theme: "board" },
  steps: [
    pick("t19-simetria", "Piezas simétricas", "Una placa tiene dos ejes de simetría perpendiculares. ¿Qué parte de la vista basta con dibujar?",
      "Un cuarto, marcando los dos ejes con trazos cortos paralelos",
      [["La mitad, sin marcar el eje", "El eje de simetría se marca siempre en sus extremos."], ["Toda la vista", "Es correcto, pero no es la forma simplificada."], ["Solo el contorno exterior", "Faltarían los detalles interiores."]],
      "Con dos ejes de simetría basta un cuadrante.",
    ),
    pick("t19-diametro", "Símbolo de diámetro", "Un eje cilíndrico se acota con «Ø 40» en el alzado. ¿Qué vista se puede suprimir?",
      "La que mostraría la circunferencia",
      [["El alzado", "Es la vista donde va la cota."], ["Ninguna", "El símbolo Ø dice que la sección es circular."], ["Todas menos la planta", "Basta el alzado con el símbolo."]],
      "El símbolo Ø delante de la cota ya indica la forma circular.",
    ),
    pick("t19-ciego", "Taladro ciego", "¿Qué indica la designación «Ø15 × 40» junto a un taladro?",
      "Taladro de 15 mm de diámetro y 40 mm de profundidad",
      [["Taladro de 40 mm de diámetro y 15 de profundidad", "El primer número es el diámetro."], ["Rosca métrica de 15 mm y paso 40", "Una rosca métrica empieza por M."], ["Dos taladros, de 15 y de 40", "Es un solo taladro con su profundidad."]],
      "Sin profundidad indicada, el taladro es pasante.",
    ),
    pick("t19-roscado", "Taladro roscado", "¿Qué indica «M16 × 30» en un taladro roscado simplificado?",
      "Rosca métrica de 16 mm, con 30 mm de profundidad roscada",
      [["Rosca de paso 30", "Un paso así no existe para M16; aquí es la profundidad."], ["Taladro liso de 16 mm", "La M indica rosca métrica."], ["Tornillo de 30 mm de diámetro", "El diámetro es 16 mm."]],
      "En la representación simplificada la nota sustituye al dibujo de la rosca.",
    ),
    calc("t19-referencia", "Acotación desde una referencia", "Un eje escalonado se acota en cadena con 80, 20, 50, 15 y 35 mm. Acotado desde la cara de referencia, ¿qué cota tendría el cuarto escalón (el final del tramo de 15), en mm?", nums(165), "80 + 20 + 50 + 15 = 165 mm.", "Suma los tramos hasta ese escalón."),
    sort("t19-simbologia", "¿Qué símbolo?", "Asocia cada símbolo con lo que representa.",
      [["val", "Válvula", "cobalt"], ["bom", "Bomba", "amber"], ["bri", "Brida", "emerald"], ["tra", "Transformador", "rose"]],
      [["Dos triángulos opuestos por el vértice", "val"], ["Circunferencia con una salida tangente", "bom"], ["Dos trazos cortos perpendiculares a la tubería", "bri"], ["Dos circunferencias que se cortan", "tra"]],
      "Cada especialidad tiene sus símbolos, que el plano recoge en su leyenda.",
    ),
  ],
};
