import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

/** Lo que el libro de 2.º repite del tema 14 de 1.º se enseña con sus dibujos (`d14-*`) y prácticas (`axo-*`). */
export const diedricoAxonometricoDt2Lesson: InteractiveLesson = {
  slug: "diedrico-axonometrico-dt2",
  title: "4. Del diédrico al axonométrico",
  subtitle: DT2_SUBTITLES[13],
  stage: { theme: "board" },
  steps: [
    slide("paso", "Punto, recta y plano del diédrico a la perspectiva", [], diagrama("d2-t13-desde-diedrico"), "visual-top"),
    ...construccionPasos("axo-proyecciones-punto"),
  ],
};
