import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const inversionDt2Lesson: InteractiveLesson = {
  slug: "inversion-dt2",
  title: "6. Inversión",
  subtitle: DT2_SUBTITLES[4],
  stage: { theme: "board" },
  steps: [
    slide("inversion", "Centro, potencia y circunferencia de puntos dobles", [], diagrama("d2-t4-inversion"), "visual-top"),
    ...construccionPasos("inverso-punto-cpd"),
  ],
};
