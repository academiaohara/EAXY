import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const acotacionNormalizadaDt1Lesson: InteractiveLesson = {
  slug: "acotacion-normalizada-dt1",
  title: "1. La acotación",
  subtitle: DT1_SUBTITLES[18],
  stage: { theme: "board" },
  steps: [
    slide("tipos", "Cotas funcionales, no funcionales y auxiliares", [], diagrama("d18-tipos"), "visual-top"),
    slide("reglas", "Aplicación de las cotas", [], diagrama("d18-reglas"), "visual-top"),
  ],
};
