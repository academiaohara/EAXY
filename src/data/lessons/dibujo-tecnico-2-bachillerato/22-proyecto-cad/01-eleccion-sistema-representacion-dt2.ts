import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const eleccionSistemaRepresentacionDt2Lesson: InteractiveLesson = {
  slug: "eleccion-sistema-representacion-dt2",
  title: "1. Elegir el sistema de representación",
  subtitle: DT2_SUBTITLES[22],
  stage: { theme: "board" },
  steps: [
    slide("sistemas", "El mismo objeto en cada sistema", [], diagrama("d2-7-sistemas"), "visual-top"),
  ],
};
