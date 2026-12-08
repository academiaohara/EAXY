import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const tangenciasRectaCircunferenciaDt2Lesson: InteractiveLesson = {
  slug: "tangencias-recta-circunferencia-dt2",
  title: "3. Recta y circunferencia con un punto de tangencia",
  subtitle: DT2_SUBTITLES[5],
  stage: { theme: "board" },
  steps: [
    slide("cr-tc", "Punto de tangencia en la circunferencia", [], diagrama("d2-t5-cr-tc"), "visual-top"),
    ...construccionPasos("tangentes-circunferencia-punto-recta"),
    slide("idea", "Punto de tangencia en la recta", [], diagrama("d2-3-prc"), "visual-top"),
    ...construccionPasos("tangente-recta-punto-circunferencia"),
  ],
};
