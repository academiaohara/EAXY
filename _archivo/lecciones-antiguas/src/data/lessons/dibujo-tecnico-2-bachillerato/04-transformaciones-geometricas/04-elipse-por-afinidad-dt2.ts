import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const elipsePorAfinidadDt2Lesson: InteractiveLesson = {
  slug: "elipse-por-afinidad-dt2",
  title: "4. La elipse como afín de la circunferencia",
  subtitle: DT2_SUBTITLES[4],
  stage: { theme: "board" },
  steps: [
    slide("afinidad", "La elipse, afín de su circunferencia principal", [], diagrama("d2-2-elipse-afinidad"), "visual-top"),
    ...construccionPasos("elipse-afinidad"),
    slide("ejes", "Ejes de la elipse afín de una circunferencia", [], diagrama("d2-t4-elipse-ejes"), "visual-top"),
    slide("elementos", "Ejes, focos y excentricidad", [], diagrama("d2-2-elipse-elementos"), "visual-top"),
  ],
};
