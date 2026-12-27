import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const formatosEleccionDt2Lesson: InteractiveLesson = {
  slug: "formatos-eleccion-dt2",
  title: "1. Formatos y su elección",
  subtitle: DT2_SUBTITLES[20],
  stage: { theme: "board" },
  steps: [
    slide("serie-a", "La serie A", [], diagrama("d16-formatos"), "visual-top"),
    slide("tipos", "Hojas tipo X e Y", [], diagrama("d2-t20-tipos"), "visual-top"),
    slide("alargados", "Formatos alargados", [], diagrama("d2-t20-alargados"), "visual-top"),
  ],
};
