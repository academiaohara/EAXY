import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const rotulacionNormalizadaDt1Lesson: InteractiveLesson = {
  slug: "rotulacion-normalizada-dt1",
  title: "1. La rotulación normalizada",
  subtitle: DT1_SUBTITLES[17],
  stage: { theme: "board" },
  steps: [
    slide("objeto", "Objeto y características", [], diagrama("d17-objeto"), "visual-top"),
    slide("medidas", "Medidas de las letras", [], diagrama("d17-medidas"), "visual-top"),
    slide("alturas", "Alturas y anchuras de trazo", [], diagrama("d17-alturas"), "visual-top"),
  ],
};
