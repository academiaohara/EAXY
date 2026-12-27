import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

/** Lo que el libro de 2.º repite del tema 14 de 1.º se enseña con sus dibujos (`d14-*`) y prácticas (`axo-*`). */
export const escalaCircunferenciaIsometricaDt2Lesson: InteractiveLesson = {
  slug: "escala-circunferencia-isometrica-dt2",
  title: "1. Escala isométrica y circunferencia",
  subtitle: DT2_SUBTITLES[13],
  stage: { theme: "board" },
  steps: [
    slide("escala", "La escala isométrica", [], diagrama("d14-escala"), "visual-top"),
    ...construccionPasos("axo-escala-isometrica"),
    slide("circunferencia", "La circunferencia en los tres planos", [], diagrama("d14-circunferencia-planos"), "visual-top"),
    slide("ovalo", "El óvalo isométrico", [], diagrama("d14-ovalo"), "visual-top"),
    ...construccionPasos("axo-ovalo-isometrico"),
    slide("sin-reducir", "Perspectivas sin reducir", [], diagrama("d14-sin-reducir"), "visual-top"),
  ],
};
