import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const tangenciasDosRectasDt2Lesson: InteractiveLesson = {
  slug: "tangencias-dos-rectas-dt2",
  title: "2. Tangentes a dos rectas: por un punto o a una circunferencia",
  subtitle: DT2_SUBTITLES[5],
  stage: { theme: "board" },
  steps: [
    slide("rrp", "Dos rectas y un punto", [], diagrama("d2-t5-rrp"), "visual-top"),
    slide("rrc", "Dos rectas y una circunferencia: dilatación", [], diagrama("d2-t5-rrc"), "visual-top"),
  ],
};
