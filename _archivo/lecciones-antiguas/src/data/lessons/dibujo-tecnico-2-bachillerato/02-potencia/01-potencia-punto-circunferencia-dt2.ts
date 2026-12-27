import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const potenciaPuntoCircunferenciaDt2Lesson: InteractiveLesson = {
  slug: "potencia-punto-circunferencia-dt2",
  title: "1. Potencia de un punto respecto de una circunferencia",
  subtitle: DT2_SUBTITLES[2],
  stage: { theme: "board" },
  steps: [
    slide("potencia", "Un producto que no cambia", [], diagrama("d2-3-potencia"), "visual-top"),
    slide("signo", "El signo de la potencia", [], diagrama("d2-3-signo"), "visual-top"),
  ],
};
