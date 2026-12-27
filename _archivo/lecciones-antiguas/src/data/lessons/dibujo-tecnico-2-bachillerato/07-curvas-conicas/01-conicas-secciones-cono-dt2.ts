import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const conicasSeccionesConoDt2Lesson: InteractiveLesson = {
  slug: "conicas-secciones-cono-dt2",
  title: "1. Las cónicas como secciones de un cono",
  subtitle: DT2_SUBTITLES[7],
  stage: { theme: "board" },
  steps: [
    slide("secciones", "Cuatro curvas, un solo cono", [], diagrama("d2-4-secciones"), "visual-top"),
    slide("dandelin", "Las esferas de Dandelin", [], diagrama("d2-4-dandelin"), "visual-top"),
    slide("excentricidad", "Foco, directriz y excentricidad", [], diagrama("d2-4-excentricidad"), "visual-top"),
  ],
};
