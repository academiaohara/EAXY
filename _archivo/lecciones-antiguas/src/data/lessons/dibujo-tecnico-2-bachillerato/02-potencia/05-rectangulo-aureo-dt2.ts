import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const rectanguloAureoDt2Lesson: InteractiveLesson = {
  slug: "rectangulo-aureo-dt2",
  title: "5. Rectángulo áureo",
  subtitle: DT2_SUBTITLES[2],
  stage: { theme: "board" },
  steps: [
    slide("rectangulo", "Rectángulo áureo", [], diagrama("d2-t2-rectangulo-aureo"), "visual-top"),
    ...construccionPasos("rectangulo-aureo"),
  ],
};
