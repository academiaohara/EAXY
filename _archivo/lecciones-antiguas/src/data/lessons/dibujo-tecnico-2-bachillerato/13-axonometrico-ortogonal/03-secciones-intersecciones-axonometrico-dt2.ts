import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

/** Lo que el libro de 2.º repite del tema 14 de 1.º se enseña con sus dibujos (`d14-*`) y prácticas (`axo-*`). */
export const seccionesInterseccionesAxonometricoDt2Lesson: InteractiveLesson = {
  slug: "secciones-intersecciones-axonometrico-dt2",
  title: "3. Secciones e intersecciones",
  subtitle: DT2_SUBTITLES[13],
  stage: { theme: "board" },
  steps: [
    slide("cono", "Secciones del cono", [], diagrama("d2-t13-secciones-cono"), "visual-top"),
    slide("intersecciones", "Intersección de planos", [], diagrama("d14-intersecciones"), "visual-top"),
    ...construccionPasos("axo-interseccion-planos"),
    slide("recta-plano", "Intersección de recta y plano", [], diagrama("d14-recta-plano"), "visual-top"),
    ...construccionPasos("axo-recta-plano"),
  ],
};
