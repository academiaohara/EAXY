import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const cicloideDt2Lesson: InteractiveLesson = {
  slug: "cicloide-dt2",
  title: "1. Curvas cíclicas: la cicloide",
  subtitle: DT2_SUBTITLES[6],
  stage: { theme: "board" },
  steps: [
    slide("ciclicas", "Curvas cíclicas", [], diagrama("d2-t6-ciclicas"), "visual-top"),
    slide("cicloide", "La cicloide por puntos", [], diagrama("d2-t6-cicloide"), "visual-top"),
    ...construccionPasos("cicloide-puntos"),
    slide("variantes", "Acortada, alargada, tangente y normal", [], diagrama("d2-t6-cicloide-variantes"), "visual-top"),
  ],
};
