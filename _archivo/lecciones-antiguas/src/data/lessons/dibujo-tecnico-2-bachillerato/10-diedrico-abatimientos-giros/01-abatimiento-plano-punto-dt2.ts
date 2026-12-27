import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const abatimientoPlanoPuntoDt2Lesson: InteractiveLesson = {
  slug: "abatimiento-plano-punto-dt2",
  title: "1. Abatimiento de un plano: el punto y la charnela",
  subtitle: DT2_SUBTITLES[10],
  stage: { theme: "board" },
  steps: [
    slide("abatimiento", "Por qué abatir", [], diagrama("d2-5-abatimiento"), "visual-top"),
    ...construccionPasos("abatimiento-punto-plano"),
    slide("traza", "Abatimiento de la traza vertical", [], diagrama("d2-t10-abatimiento-traza"), "visual-top"),
  ],
};
