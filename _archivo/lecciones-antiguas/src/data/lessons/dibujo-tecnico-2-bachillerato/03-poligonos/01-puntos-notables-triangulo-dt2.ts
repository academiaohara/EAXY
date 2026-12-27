import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const puntosNotablesTrianguloDt2Lesson: InteractiveLesson = {
  slug: "puntos-notables-triangulo-dt2",
  title: "1. Rectas y puntos notables del triángulo",
  subtitle: DT2_SUBTITLES[3],
  stage: { theme: "board" },
  steps: [
    slide("notables", "Rectas y puntos notables", [], diagrama("d2-t3-notables"), "visual-top"),
  ],
};
