import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const girosDiedricoDt2Lesson: InteractiveLesson = {
  slug: "giros-diedrico-dt2",
  title: "4. Giros en el sistema diédrico",
  subtitle: DT2_SUBTITLES[10],
  stage: { theme: "board" },
  steps: [
    slide("giro", "Giro con eje vertical", [], diagrama("d2-5-giro"), "visual-top"),
    ...construccionPasos("giro-verdadera-magnitud"),
    slide("plano", "Giro de un plano hasta hacerlo proyectante", [], diagrama("d2-t10-giro-proyectante"), "visual-top"),
  ],
};
