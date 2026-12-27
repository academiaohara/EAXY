import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const ejeRadicalCentroRadicalDt2Lesson: InteractiveLesson = {
  slug: "eje-radical-centro-radical-dt2",
  title: "2. Eje radical de dos circunferencias",
  subtitle: DT2_SUBTITLES[2],
  stage: { theme: "board" },
  steps: [
    slide("eje", "Eje radical de dos circunferencias", [], diagrama("d2-3-eje-radical"), "visual-top"),
    ...construccionPasos("eje-radical-auxiliar"),
    slide("casos", "Otros casos del eje radical", [], diagrama("d2-t2-eje-radical-casos"), "visual-top"),
  ],
};
