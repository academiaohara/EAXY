import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const interseccionRectaPlanoDt2Lesson: InteractiveLesson = {
  slug: "interseccion-recta-plano-dt2",
  title: "4. Intersección de recta y plano",
  subtitle: DT2_SUBTITLES[8],
  stage: { theme: "board" },
  steps: [
    slide("recta-plano", "Intersección de una recta con un plano", [], diagrama("d2-t8-recta-plano"), "visual-top"),
  ],
};
