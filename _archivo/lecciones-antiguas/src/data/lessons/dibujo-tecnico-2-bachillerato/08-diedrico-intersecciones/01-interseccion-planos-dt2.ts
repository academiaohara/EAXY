import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const interseccionPlanosDt2Lesson: InteractiveLesson = {
  slug: "interseccion-planos-dt2",
  title: "1. Intersección de dos planos",
  subtitle: DT2_SUBTITLES[8],
  stage: { theme: "board" },
  steps: [
    slide("oblicuos", "Intersección de dos planos oblicuos", [], diagrama("d2-t8-oblicuos"), "visual-top"),
    ...construccionPasos("interseccion-planos-oblicuos"),
  ],
};
