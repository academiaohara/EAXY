import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const distanciaPuntoRectaCambioPlanoDt2Lesson: InteractiveLesson = {
  slug: "distancia-punto-recta-cambio-plano-dt2",
  title: "3. Distancias y verdaderas magnitudes",
  subtitle: DT2_SUBTITLES[9],
  stage: { theme: "board" },
  steps: [
    slide("puntos", "Distancia entre dos puntos", [], diagrama("d2-t9-distancia-puntos"), "visual-top"),
    ...construccionPasos("distancia-dos-puntos"),
    slide("punto-plano", "Distancia de un punto a un plano", [], diagrama("d2-t9-distancia-punto-plano"), "visual-top"),
    slide("distancia", "Distancia de un punto a una recta: la recta vista de punta", [], diagrama("d2-5-distancia"), "visual-top"),
  ],
};
