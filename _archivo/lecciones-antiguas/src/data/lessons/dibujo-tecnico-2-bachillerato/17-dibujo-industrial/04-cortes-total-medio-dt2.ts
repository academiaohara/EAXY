import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const cortesTotalMedioDt2Lesson: InteractiveLesson = {
  slug: "cortes-total-medio-dt2",
  title: "4. Cortes: rayado, tipos de corte y medio corte",
  subtitle: DT2_SUBTITLES[17],
  stage: { theme: "board" },
  steps: [
    slide("cortes", "Corte total y medio corte", [], diagrama("d2-8-cortes"), "visual-top"),
    slide("rayado", "Rayado de cortes en un conjunto", [], diagrama("d2-t17-rayado"), "visual-top"),
    slide("planos", "Cortes por planos paralelos y concurrentes", [], diagrama("d2-t17-planos-corte"), "visual-top"),
  ],
};
