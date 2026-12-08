import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const cambiosPlanoDt2Lesson: InteractiveLesson = {
  slug: "cambios-plano-dt2",
  title: "3. Cambios de plano",
  subtitle: DT2_SUBTITLES[10],
  stage: { theme: "board" },
  steps: [
    slide("cambio", "Cambio de plano vertical", [], diagrama("d2-5-cambio"), "visual-top"),
    ...construccionPasos("cambio-plano-verdadera-magnitud"),
    slide("proyectante", "Un plano oblicuo pasa a proyectante", [], diagrama("d2-t10-cambio-proyectante"), "visual-top"),
  ],
};
