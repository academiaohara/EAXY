import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

/** Lo que el libro de 2.º repite del tema 15 de 1.º se enseña con sus dibujos (`d15-*`) y prácticas (`cab-*`). */
export const caballeraDistanciasFigurasDt2Lesson: InteractiveLesson = {
  slug: "caballera-distancias-figuras-dt2",
  title: "2. Distancias y figuras planas",
  subtitle: DT2_SUBTITLES[14],
  stage: { theme: "board" },
  steps: [
    slide("distancia", "Distancia entre dos puntos", [], diagrama("d15-distancia-1"), "visual-top"),
    ...construccionPasos("cab-distancia-y"),
    slide("figuras", "Figuras planas en los planos del triedro", [], diagrama("d15-figuras"), "visual-top"),
    ...construccionPasos("cab-triangulo-xoy"),
  ],
};
