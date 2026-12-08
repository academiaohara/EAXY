import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { calc, nums, pick, sort } from "@/data/lessons/tec1-helpers";

/** Ejercicios del tema 1 de Dibujo Técnico 2º Bachillerato (trazados en el plano), a partir de las actividades del libro. */
export const ejerciciosTrazadosPlanoDt2Lesson: InteractiveLesson = {
  slug: "ejercicios-trazados-plano-dt2",
  title: "6. Ejercicios del tema",
  subtitle: DT2_SUBTITLES[1],
  stage: { theme: "board" },
  steps: [
    calc("t1-arco-capaz-radio", "Radio del arco capaz", "Un segmento AB mide 4 cm. ¿Qué radio tiene su arco capaz de 45°, en cm? (R = AB / (2 sen 45°), dos decimales)", nums(2.83, 2.828), "R = 4 / (2 · 0,7071) ≈ 2,83 cm.", "El ángulo central es el doble del inscrito."),
    calc("t1-altura", "Teorema de la altura", "En un triángulo rectángulo, la altura divide la hipotenusa en m = 3 cm y n = 5 cm. ¿Cuánto mide la altura, en cm? (dos decimales)", nums(3.87, 3.873), "h² = m · n = 15, h = √15 ≈ 3,87 cm.", "La altura es media proporcional entre los dos segmentos."),
    calc("t1-cateto", "Teorema del cateto", "La hipotenusa de un triángulo rectángulo mide 10 cm y la proyección de un cateto sobre ella, 3,6 cm. ¿Cuánto mide ese cateto, en cm?", nums(6), "b² = a · m = 10 · 3,6 = 36, b = 6 cm.", "El cateto es media proporcional entre la hipotenusa y su proyección."),
    calc("t1-hipotenusa", "Triángulo con la altura y una proyección", "Se conocen la altura h = 3 cm y la proyección m = 2,5 cm. ¿Cuánto mide la hipotenusa, en cm? (n = h²/m)", nums(6.1), "n = 9 / 2,5 = 3,6 cm; a = m + n = 6,1 cm.", "Halla primero n con el teorema de la altura."),
    calc("t1-media", "Media proporcional", "¿Cuál es la media proporcional entre a = 8 cm y b = 2 cm, en cm?", nums(4), "x² = 8 · 2 = 16, x = 4 cm.", "x² = a · b."),
    calc("t1-tercera", "Tercera proporcional", "¿Cuál es la tercera proporcional a a = 4 cm y b = 6 cm, en cm? (a/b = b/x)", nums(9), "x = b² / a = 36 / 4 = 9 cm.", "Despeja x."),
    calc("t1-cuarta", "Cuarta proporcional", "¿Cuál es la cuarta proporcional a a = 3, b = 4 y c = 6 cm, en cm? (a/b = c/x)", nums(8), "x = b · c / a = 24 / 3 = 8 cm.", "Despeja x."),
    calc("t1-cuadratura", "Cuadratura del círculo", "¿Qué lado tiene el cuadrado de igual área que un círculo de radio 1 cm, en cm? (dos decimales)", nums(1.77, 1.772), "L² = π · 1² → L = √π ≈ 1,77 cm.", "Iguala las áreas."),
    pick("t1-inscriptible", "Cuadrilátero inscriptible", "¿Qué condición basta para que un cuadrilátero convexo sea inscriptible?",
      "Que sus ángulos opuestos sumen 180°",
      [["Que sus lados sean iguales", "Un rombo no cuadrado no es inscriptible."], ["Que sus diagonales sean perpendiculares", "Eso no garantiza que los vértices estén en una circunferencia."], ["Que tenga dos lados paralelos", "Solo los trapecios isósceles lo son."]],
      "Cada ángulo es arco capaz del arco que abarca; los dos arcos suman 360°, así que los ángulos opuestos suman 180°.",
    ),
    pick("t1-soluciones", "Triángulo con el arco capaz", "Se construye un triángulo con a = 3 cm, b = 4,5 cm y Â = 30°. El diámetro del arco capaz de a para 30° es 6 cm. ¿Cuántas soluciones hay?",
      "Dos, porque b está entre a y el diámetro",
      [["Ninguna", "Solo si b fuera mayor que el diámetro."], ["Una", "Habría una si b fuera igual al diámetro o menor que a."], ["Infinitas", "Los datos fijan el triángulo salvo la simetría de los dos cortes."]],
      "La circunferencia de centro C y radio b corta dos veces al arco capaz.",
    ),
    sort("t1-angulos", "¿Cómo se construye?", "Asocia cada ángulo con su construcción con el compás.",
      [["bis", "Bisectriz de otro", "cobalt"], ["suma", "Suma de 90° y otro", "amber"], ["doble", "Dos veces 60°", "emerald"]],
      [["37° 30'", "bis"], ["22° 30'", "bis"], ["105°", "suma"], ["135°", "suma"], ["150°", "suma"], ["120°", "doble"]],
      "37° 30' es la mitad de 75°, y 22° 30' la de 45°; 105°, 135° y 150° suman 15°, 45° y 60° al ángulo recto; 120° son dos cuerdas iguales al radio.",
    ),
  ],
};
