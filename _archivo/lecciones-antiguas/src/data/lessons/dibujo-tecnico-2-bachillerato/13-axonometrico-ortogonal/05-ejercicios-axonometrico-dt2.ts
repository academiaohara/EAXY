import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { calc, nums, pick, sort } from "@/data/lessons/tec1-helpers";

/** Ejercicios del tema 13 de Dibujo Técnico 2º Bachillerato (sistema axonométrico ortogonal), separados de las lecciones de teoría. */
export const ejerciciosAxonometricoDt2Lesson: InteractiveLesson = {
  slug: "ejercicios-axonometrico-dt2",
  title: "5. Ejercicios del tema",
  subtitle: DT2_SUBTITLES[13],
  stage: { theme: "board" },
  steps: [
    calc("t13-07l1-calc-amp", "Dibujo a escala 1", "El coeficiente de reducción de la isométrica es 0,816. ¿Por cuánto queda ampliado un dibujo a escala 1 respecto de la proyección real? (dos decimales)", nums(1.22, 1.2247), "1 / 0,816 ≈ 1,22.", "Divide 1 entre el coeficiente."),
    calc("t13-07l1-calc-ang", "Ángulo entre ejes", "En isométrica, ¿qué ángulo forman entre sí los ejes en el dibujo, en grados?", nums(120), "Los tres ejes se reparten el giro completo: 360 / 3 = 120°.", "Son tres ejes iguales."),
    sort("t13-07l1-clasifica", "Aristas en isométrica", "Clasifica cada arista de un prisma hexagonal según se vea o esté oculta, desde el observador isométrico.",
      [["vis", "Vista (continua)", "cobalt"], ["ocu", "Oculta (discontinua)", "amber"]],
      [["Arista de la tapa superior", "vis"], ["Arista vertical entre dos caras visibles", "vis"], ["Arista de la base en una cara visible", "vis"], ["Arista de la base del lado opuesto al observador", "ocu"], ["Arista vertical entre dos caras traseras", "ocu"], ["Arista de la base trasera de la pirámide", "ocu"]],
      "Es visible la arista que toca alguna cara visible.",
    ),
    pick("t13-07l1-check", "Isométrica", "En una axonometría isométrica ortogonal, ¿cómo son los coeficientes de reducción de los tres ejes?",
      "Iguales entre sí",
      [["Distintos entre sí", "Eso sería trimetría."], ["Dos iguales y uno distinto", "Eso sería dimetría."], ["Todos 1", "Solo al dibujar a escala 1."]],
      "En la isométrica los tres coeficientes valen √(2/3) ≈ 0,816.",
    ),
    calc("t13-05-reduccion", "Coeficiente isométrico", "Una arista de 50 mm paralela a un eje, ¿cuánto mide en la perspectiva isométrica reducida, en mm? (un decimal; coeficiente 0,816)", nums(40.8, 40.82), "50 · 0,816 ≈ 40,8 mm.", "Multiplica por cos 35° 16′."),
    calc("t13-05-sin-reducir", "Perspectiva sin reducir", "¿Cuánto más grande sale una pieza dibujada sin reducir que con el coeficiente isométrico, en %? (redondeado a entero)", nums(22, 22.5), "1/0,816 ≈ 1,22: un 22 % mayor.", "Inverso del coeficiente."),
    calc("t13-05-elipse", "Eje mayor de la elipse", "Una circunferencia de 40 mm de diámetro en un plano coordenado, dibujada con la escala reducida: ¿cuánto mide el eje mayor de su elipse, en mm?", nums(40), "El eje mayor de la elipse es igual al diámetro real: 40 mm.", "El eje mayor no se reduce."),
    pick("t13-05-contorno", "Contorno del cono", "En la perspectiva de un cono de revolución, ¿qué generatrices forman el contorno aparente?",
      "Las tangentes desde el vértice a la elipse de la base",
      [["Las que pasan por los extremos del eje mayor", "Eso es en el cilindro."], ["Las paralelas a los ejes", "No tienen por qué ser de contorno."], ["Las que van a los extremos del eje menor", "Esas quedan dentro de la figura."]],
      "Desde V se trazan las dos tangentes a la elipse; el arco de detrás, entre los puntos de tangencia, queda oculto.",
    ),
    sort("t13-05-secciones", "¿Qué sección?", "Asocia cada plano que corta a un cono con la curva que produce.",
      [["cir", "Circunferencia", "cobalt"], ["eli", "Elipse", "amber"], ["par", "Parábola", "emerald"], ["hip", "Hipérbola", "rose"]],
      [["Perpendicular al eje", "cir"], ["Corta a todas las generatrices", "eli"], ["Paralelo a una generatriz", "par"], ["Paralelo a dos generatrices", "hip"]],
      "En perspectiva todas se dibujan por puntos, cortando generatrices.",
    ),
  ],
};
